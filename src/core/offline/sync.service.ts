import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { ListsService } from '../_service/lists.service';
import {
  draftListIds,
  parseDraft,
  readDraft,
  writeDraft,
} from './list-draft.storage';

const REQUEST_TIMEOUT = 30000;
/** The last one repeats until everything is sent. */
const RETRY_DELAYS = [5000, 15000, 30000, 60000];

/** Sends changes left on the device, whichever screen is open. */
@Injectable({ providedIn: 'root' })
export class SyncService {
  private listsService = inject(ListsService);

  /** Lists open on the screen save themselves. */
  private openLists = new Map<object, string>();
  /** Drafts the server refused; sending them again won't help. */
  private rejected = new Map<string, string>();
  private running = false;
  private runAgain = false;
  private retries = 0;
  private timer?: ReturnType<typeof setTimeout>;

  start(): void {
    window.addEventListener('online', () => this.sendNow());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.sendNow();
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

  private sendNow(): void {
    this.retries = 0;
    this.send();
  }

  private async send(): Promise<void> {
    clearTimeout(this.timer);
    if (this.running) {
      this.runAgain = true;
      return;
    }
    // The 'online' event starts it again.
    if (!navigator.onLine) return;

    this.running = true;
    // Only one browser tab sends at a time.
    const allSent = await (navigator.locks
      ? navigator.locks.request('sync', () => this.sendDrafts())
      : this.sendDrafts());
    this.running = false;

    if (this.runAgain) {
      this.runAgain = false;
      this.send();
    } else if (!allSent) {
      this.scheduleRetry();
    }
  }

  private scheduleRetry(): void {
    clearTimeout(this.timer);
    const delay = RETRY_DELAYS[Math.min(this.retries++, RETRY_DELAYS.length - 1)];
    this.timer = setTimeout(() => this.send(), delay);
  }

  /** Returns false when something has to be sent later. */
  private async sendDrafts(): Promise<boolean> {
    let allSent = true;
    for (const listId of draftListIds()) {
      const draft = readDraft(listId);
      if (!draft || this.isOpen(listId)) continue;
      if (this.rejected.get(listId) === draft) continue;
      if (!(await this.sendDraft(listId, draft))) allSent = false;
    }
    return allSent;
  }

  private async sendDraft(listId: string, draft: string): Promise<boolean> {
    try {
      const list = await firstValueFrom(
        this.listsService
          .patchProducts(listId, parseDraft(draft))
          .pipe(timeout(REQUEST_TIMEOUT)),
      );
      this.listsService.storeList(listId, list);
      // Opened in the meantime: the screen still needs its draft.
      if (this.isOpen(listId)) return true;
      if (readDraft(listId) !== draft) return false;
      writeDraft(listId, null);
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
        this.rejected.set(listId, draft);
        return true;
      }
      return false;
    }
  }

  private isOpen(listId: string): boolean {
    return [...this.openLists.values()].includes(listId);
  }
}
