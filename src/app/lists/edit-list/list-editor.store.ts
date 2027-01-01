import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, interval } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { ListsService } from 'src/core/_service/lists.service';
import { Product } from 'src/core/interface/product';
import { SaveStatus } from '../../shared/save-status/save-status.component';
import { applyChanges, diffProducts, hasChanges } from './list-changes';
import { parseDraft, readDraft, writeDraft } from './list-draft.storage';

export type LoadState = 'loading' | 'ready' | 'failed';

const AUTOSAVE_DELAY = 3000;
const RESULT_VISIBLE_TIME = 2000;
const REQUEST_TIMEOUT = 30000;
const REFRESH_INTERVAL = 20000;
const RETRY_DELAYS =[5000, 15000, 30000];

/** State of one edited list. Provide it in the component, not in root. */
@Injectable()
export class ListEditorStore {
  private listsService = inject(ListsService);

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
      .subscribe(() => this.saveNow());

    fromEvent(document, 'visibilitychange')
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (document.visibilityState === 'hidden') this.saveNow();
        else this.refresh();
      });

    interval(REFRESH_INTERVAL)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.refresh());

    // Leaving the screen saves the rest; the request is not cancelled.
    inject(DestroyRef).onDestroy(() => {
      this.closed = true;
      this.saveNow();
    });
  }

  load(listId: string): void {
    this.listId = listId;
    this.loadState.set('loading');
    this.listsService.getSpecList(listId).subscribe({
      next: (list) => {
        if (this.closed) return;
        // The server answers with null when the list doesn't exist.
        if (!list) return this.loadState.set('failed');

        const products = this.withAmount(list.products);
        const unsaved = parseDraft(readDraft(listId));
        this.base.set(products);
        this.draft.set(applyChanges(products, unsaved));
        this.storeDraft();
        this.loadState.set('ready');
        if (this.hasUnsavedChanges()) this.scheduleSave(AUTOSAVE_DELAY);
      },
      error: () => this.loadState.set('failed'),
    });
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
  }

  private save(): void {
    clearTimeout(this.saveTimer);
    // Changes made while saving are picked up in onSaved / onSaveFailed.
    if (this.saving || !this.hasUnsavedChanges()) return;

    const sent = this.draft();
    this.saving = true;
    this.showStatus('saving');
    this.listsService
      .patchProducts(this.listId, diffProducts(this.base(), sent))
      .pipe(timeout(REQUEST_TIMEOUT))
      .subscribe({
        next: (list) => this.onSaved(sent, this.withAmount(list.products)),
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
    if (this.hasUnsavedChanges()) {
      this.scheduleSave(this.closed ? 0 : AUTOSAVE_DELAY);
    }
  }

  private onSaveFailed(error: { status?: number }): void {
    this.saving = false;
    this.showStatus('failed');
    // 4xx means the server rejected the data, so the same request won't help.
    const status = error.status ?? 0;
    const rejected = status >= 400 && status < 500;
    if (!rejected && this.retries < RETRY_DELAYS.length) {
      this.scheduleSave(RETRY_DELAYS[this.retries++]);
    }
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
    if (this.loadState() !== 'ready' || this.saving) return;
    if (document.visibilityState === 'hidden') return;

    const base = this.base();
    this.listsService.getSpecList(this.listId).subscribe({
      next: (list) => {
        // A save made in the meantime has already brought a newer list.
        if (!list || this.saving || this.base() !== base) return;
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
