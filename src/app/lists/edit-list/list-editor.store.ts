import {
  computed,
  DestroyRef,
  effect,
  inject,
  Injectable,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, interval, Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { ListsService } from 'src/core/_service/lists.service';
import { List } from 'src/core/interface/list';
import { Product } from 'src/core/interface/product';
import {
  parseDraft,
  readDraft,
  writeDraft,
} from 'src/core/offline/list-draft.storage';
import { OutboxService } from 'src/core/offline/outbox.service';
import { SyncService } from 'src/core/offline/sync.service';
import { SaveStatus } from '../../shared/save-status/save-status.component';
import { applyChanges, diffProducts, hasChanges } from './list-changes';

export type LoadState = 'loading' | 'ready' | 'failed' | 'deleted';

const AUTOSAVE_DELAY = 3000;
const RESULT_VISIBLE_TIME = 2000;
const REQUEST_TIMEOUT = 30000;
const REFRESH_INTERVAL = 20000;
/** The last one repeats until the save succeeds. */
const RETRY_DELAYS = [5000, 15000, 30000, 60000];

/** State of one edited list. Provide it in the component, not in root. */
@Injectable()
export class ListEditorStore {
  private listsService = inject(ListsService);
  private sync = inject(SyncService);
  private outbox = inject(OutboxService);

  /** Last version known from the server. */
  private base = signal<Product[]>([]);
  /** Version visible on the screen. */
  private draft = signal<Product[]>([]);

  readonly products = this.draft.asReadonly();
  readonly loadState = signal<LoadState>('loading');
  readonly saveStatus = signal<SaveStatus>('idle');
  readonly hasUnsavedChanges = computed(() =>
    hasChanges(diffProducts(this.base(), this.draft())),
  );

  private listId = '';
  private saving = false;
  private closed = false;
  private retries = 0;
  private storedDraft: string | null = null;
  private saveTimer?: ReturnType<typeof setTimeout>;
  private statusTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    fromEvent(window, 'online')
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (this.loadState() === 'failed') this.load(this.listId);
        else this.saveNow();
      });

    fromEvent(document, 'visibilitychange')
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (document.visibilityState === 'hidden') this.saveNow();
        else this.refresh();
      });

    interval(REFRESH_INTERVAL)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.refresh());

    // The list or its new product has just reached the server, so the rest can too.
    effect(() => {
      this.outbox.pendingIds();
      untracked(() => {
        if (this.loadState() === 'ready' && this.hasUnsavedChanges()) {
          this.scheduleSave(AUTOSAVE_DELAY);
        }
      });
    });

    // Leaving the screen saves the rest; the request is not cancelled.
    // What is still left on the device is then sent by SyncService.
    inject(DestroyRef).onDestroy(() => {
      this.closed = true;
      this.saveNow();
      // There is nowhere to send these changes any more.
      if (this.loadState() === 'deleted') writeDraft(this.listId, null);
      if (!this.saving) this.sync.listClosed(this, false);
    });
  }

  /** Shows the copy from the device at once, if there is one. */
  load(listId: string): void {
    this.listId = listId;
    this.sync.listOpened(this, listId);
    const stored = this.listsService.storedList(listId);
    if (stored) {
      this.show(stored);
      this.refresh();
      return;
    }

    this.loadState.set('loading');
    this.listsService.getSpecList(listId).subscribe({
      next: (list) => {
        if (this.closed) return;
        if (!list) return this.onDeleted();
        this.listsService.storeList(listId, list);
        this.show(list);
      },
      error: () => this.loadState.set('failed'),
    });
  }

  private show(list: List): void {
    const products = this.withAmount(list.products);
    const unsaved = parseDraft(readDraft(list._id));
    this.base.set(products);
    this.draft.set(applyChanges(products, unsaved));
    this.storeDraft();
    this.loadState.set('ready');

    // Changes made before opening may be on their way to the server. Waiting for
    // them keeps the order of saves, and lets the user still take them back.
    const save = this.listsService.currentSave(list._id);
    if (save) this.waitForSave(applyChanges(products, save.changes), save.list);
    else if (this.hasUnsavedChanges()) this.scheduleSave(AUTOSAVE_DELAY);
  }

  /** Changes products on the screen and saves them after a short pause. */
  update(change: (products: Product[]) => Product[]): void {
    if (this.loadState() !== 'ready') return;
    this.draft.update(change);
    this.storeDraft();
    this.retries = 0;
    this.scheduleSave(AUTOSAVE_DELAY);
  }

  saveNow(): void {
    this.retries = 0;
    this.save();
    // The save waits for a connection, so the tap needs its own answer.
    const waits = !navigator.onLine || this.isNew();
    if (waits && this.hasUnsavedChanges()) this.showStatus('failed');
  }

  /** The server doesn't know this list yet; SyncService sends it first. */
  private isNew(): boolean {
    return this.outbox.pendingIds().has(this.listId);
  }

  private save(): void {
    clearTimeout(this.saveTimer);
    // Changes made while saving are picked up in onSaved / onSaveFailed.
    if (this.saving || !this.hasUnsavedChanges()) return;
    if (this.loadState() !== 'ready') return;
    // Changes stay on the device; the 'online' event saves them.
    if (!navigator.onLine || this.isNew()) return;

    const changes = this.outbox.withoutPending(
      diffProducts(this.base(), this.draft()),
    );
    // The rest waits for new products to reach the server.
    if (!hasChanges(changes)) return;

    this.waitForSave(
      applyChanges(this.base(), changes),
      this.listsService.patchProducts(this.listId, changes),
    );
  }

  private waitForSave(sent: Product[], save: Observable<List>): void {
    this.saving = true;
    this.showStatus('saving');
    save.pipe(timeout(REQUEST_TIMEOUT)).subscribe({
      next: (list) => {
        this.listsService.storeList(this.listId, list);
        this.onSaved(sent, this.withAmount(list.products));
      },
      error: (error) => this.onSaveFailed(error),
    });
  }

  private onSaved(sent: Product[], saved: Product[]): void {
    const madeWhileSaving = diffProducts(sent, this.draft());
    this.base.set(saved);
    this.draft.set(applyChanges(saved, madeWhileSaving));
    this.storeDraft();
    this.saving = false;
    this.retries = 0;
    this.showStatus('saved');
    if (this.closed) this.sync.listClosed(this, false);
    else if (this.hasUnsavedChanges()) this.scheduleSave(AUTOSAVE_DELAY);
  }

  private onDeleted(): void {
    this.listsService.storeList(this.listId, null);
    this.loadState.set('deleted');
  }

  private onSaveFailed(error: { status?: number; error?: unknown }): void {
    this.saving = false;
    this.showStatus('failed');
    if (this.closed) return this.sync.listClosed(this, true);
    // Checks the message, as the hosting also answers 404 when it is down.
    if (error.error === 'list_not_found') return this.onDeleted();
    // The server rejected the data, so the same request won't help.
    if (error.status === 400) return;

    const delay = RETRY_DELAYS[Math.min(this.retries++, RETRY_DELAYS.length - 1)];
    this.scheduleSave(delay);
  }

  private scheduleSave(delay: number): void {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.save(), delay);
  }

  private showStatus(status: SaveStatus): void {
    clearTimeout(this.statusTimer);
    this.saveStatus.set(status);
    if (status === 'saved' || status === 'failed') {
      this.statusTimer = setTimeout(
        () => this.saveStatus.set('idle'),
        RESULT_VISIBLE_TIME,
      );
    }
  }

  /** Takes changes made by others, keeping the ones not saved here yet. */
  private refresh(): void {
    if (this.loadState() !== 'ready' || this.saving || this.isNew()) return;
    if (document.visibilityState === 'hidden') return;

    const base = this.base();
    this.listsService.getSpecList(this.listId).subscribe({
      next: (list) => {
        // A save made in the meantime has already brought a newer list.
        if (this.closed || this.saving || this.base() !== base) return;
        if (!list) return this.onDeleted();

        this.listsService.storeList(this.listId, list);
        const unsaved = diffProducts(base, this.draft());
        const products = this.withAmount(list.products);
        this.base.set(products);
        this.draft.set(applyChanges(products, unsaved));
        this.storeDraft();
      },
      error: () => {}, // The next refresh will try again.
    });
  }

  private storeDraft(): void {
    // After leaving, the list may be open again with a newer draft; keep it.
    if (this.closed && readDraft(this.listId) !== this.storedDraft) return;

    const changes = diffProducts(this.base(), this.draft());
    this.storedDraft = hasChanges(changes) ? JSON.stringify(changes) : null;
    writeDraft(this.listId, this.storedDraft);
  }

  private withAmount(products: Product[]): Product[] {
    return products.filter((product) => product.amountToBuy > 0);
  }
}
