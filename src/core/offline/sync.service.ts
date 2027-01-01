import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { CategoryService } from '../_service/category.service';
import { ListsService } from '../_service/lists.service';
import { ProductService } from '../_service/product.service';
import { ListChanges } from '../interface/list';
import {
  draftListIds,
  draftVersion,
  parseDraft,
  readDraft,
  writeDraft,
} from './list-draft.storage';
import { NewItem, OutboxService } from './outbox.service';

const REQUEST_TIMEOUT = 30000;
/** The last one repeats until everything is sent. */
const RETRY_DELAYS = [5000, 15000, 30000, 60000];

/** Sends changes left on the device, whichever screen is open. */
@Injectable({ providedIn: 'root' })
export class SyncService {
  private listsService = inject(ListsService);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private outbox = inject(OutboxService);

  readonly online = signal<boolean>(navigator.onLine);
  /** When the server last failed to answer; null when it works. */
  readonly failedAt = signal<Date | null>(null);
  /** Sending right now. */
  readonly sending = signal<boolean>(false);

  /** Lists open on the screen save themselves. */
  private openLists = new Map<object, string>();
  /** Drafts the server refused; sending them again won't help. */
  private rejected = signal<ReadonlyMap<string, string>>(new Map());
  readonly rejectedListIds = computed<string[]>(() => {
    draftVersion();
    return [...this.rejected()]
      .filter(([listId, draft]) => readDraft(listId) === draft)
      .map(([listId]) => listId);
  });
  private runAgain = false;
  private retries = 0;
  private timer?: ReturnType<typeof setTimeout>;

  start(): void {
    // Asks the browser not to clear unsent changes when the device is full.
    navigator.storage?.persist?.().catch(() => {});
    window.addEventListener('online', () => {
      this.online.set(true);
      this.sendNow();
    });
    window.addEventListener('offline', () => this.online.set(false));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.sendNow();
    });
    // It has just failed to be sent, so the next attempt comes a bit later.
    this.outbox.added.subscribe(() => {
      this.retries = 0;
      this.scheduleRetry();
    });
    this.sendNow();
  }

  listOpened(owner: object, listId: string): void {
    this.openLists.set(owner, listId);
  }

  /** From now on changes left on this list are sent from here. */
  listClosed(owner: object, saveFailed: boolean): void {
    this.openLists.delete(owner);
    if (saveFailed) this.scheduleRetry();
    else this.sendNow();
  }

  /** The open list saves itself, but everyone should know it can't. */
  listSaved(saved: boolean): void {
    this.failedAt.set(saved ? null : new Date());
  }

  /** The server refused this draft. */
  reject(listId: string): void {
    const draft = readDraft(listId);
    if (draft) {
      this.rejected.update((rejected) => new Map(rejected).set(listId, draft));
    }
  }

  sendRejected(listId: string): void {
    this.rejected.update((rejected) => {
      const rest = new Map(rejected);
      rest.delete(listId);
      return rest;
    });
    this.sendNow();
  }

  sendNow(): void {
    this.retries = 0;
    this.send();
  }

  private async send(): Promise<void> {
    clearTimeout(this.timer);
    if (this.sending()) {
      this.runAgain = true;
      return;
    }
    // The 'online' event starts it again.
    if (!navigator.onLine) return;

    this.sending.set(true);
    // Only one browser tab sends at a time.
    const allSent = await (navigator.locks
      ? navigator.locks.request('sync', () => this.sendAll())
      : this.sendAll());
    this.sending.set(false);

    if (this.runAgain) {
      this.runAgain = false;
      this.send();
    } else if (allSent) {
      this.failedAt.set(null);
    } else {
      this.scheduleRetry();
    }
  }

  private scheduleRetry(): void {
    this.failedAt.set(new Date());
    clearTimeout(this.timer);
    const delay = RETRY_DELAYS[Math.min(this.retries++, RETRY_DELAYS.length - 1)];
    this.timer = setTimeout(() => this.send(), delay);
  }

  /** Returns false when something has to be sent later. */
  private async sendAll(): Promise<boolean> {
    // Another tab may have sent some of them while this one was waiting.
    this.outbox.reload();
    const itemsSent = await this.sendNewItems();
    const draftsSent = await this.sendDrafts();
    return itemsSent && draftsSent;
  }

  /** Categories first, because products need them. */
  private async sendNewItems(): Promise<boolean> {
    let allSent = true;
    for (const kind of ['category', 'product', 'list']) {
      for (const entry of this.outbox.items()) {
        if (entry.kind !== kind || entry.conflict) continue;
        if (this.outbox.waitsForCategory(entry)) continue;
        if (!(await this.sendNewItem(entry))) allSent = false;
      }
    }
    return allSent;
  }

  private requestFor(entry: NewItem): Observable<NewItem['item']> {
    switch (entry.kind) {
      case 'category':
        return this.categoryService.send(entry.item);
      case 'product':
        return this.productService.send(entry.item);
      case 'list':
        return this.listsService.send(entry.item);
    }
  }

  private async sendNewItem(entry: NewItem): Promise<boolean> {
    try {
      await firstValueFrom(
        this.requestFor(entry).pipe(timeout(REQUEST_TIMEOUT)),
      );
      this.outbox.remove(entry.item._id);
      return true;
    } catch (error) {
      const { status, error: message } = error as {
        status?: number;
        error?: unknown;
      };
      if (status !== 400) return false;
      // It waits for a decision of the user.
      this.outbox.setConflict(entry.item._id, String(message));
      return true;
    }
  }

  private async sendDrafts(): Promise<boolean> {
    let allSent = true;
    for (const listId of draftListIds()) {
      const draft = readDraft(listId);
      if (!draft || this.isOpen(listId)) continue;
      if (this.rejected().get(listId) === draft) continue;
      if (!(await this.sendDraft(listId, draft))) allSent = false;
    }
    return allSent;
  }

  private async sendDraft(listId: string, draft: string): Promise<boolean> {
    // A new list has to be on the server before its products.
    if (this.outbox.pendingIds().has(listId)) return true;

    const changes = parseDraft(draft);
    const ready = this.outbox.withoutPending(changes);
    // The list is sent again when its new products reach the server.
    if (!ready.upsert.length && !ready.remove.length) return true;

    const waiting: ListChanges = {
      upsert: changes.upsert.filter((product) => !ready.upsert.includes(product)),
      remove: [],
    };
    try {
      const list = await firstValueFrom(
        this.listsService
          .patchProducts(listId, ready)
          .pipe(timeout(REQUEST_TIMEOUT)),
      );
      this.listsService.storeList(listId, list);
      // Opened in the meantime: the screen still needs its draft.
      if (this.isOpen(listId)) return true;
      if (readDraft(listId) !== draft) return false;
      writeDraft(listId, waiting.upsert.length ? JSON.stringify(waiting) : null);
      return true;
    } catch (error) {
      const { status, error: message } = error as {
        status?: number;
        error?: unknown;
      };
      if (message === 'list_not_found') {
        this.listsService.storeList(listId, null);
        writeDraft(listId, null);
        return true;
      }
      if (status === 400) {
        this.reject(listId);
        return true;
      }
      return false;
    }
  }

  private isOpen(listId: string): boolean {
    return [...this.openLists.values()].includes(listId);
  }
}
