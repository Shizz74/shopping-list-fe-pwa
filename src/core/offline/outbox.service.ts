import { computed, Injectable, signal } from '@angular/core';
import { defer, Observable, of, Subject, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { Category } from '../interface/category';
import { List, ListChanges } from '../interface/list';
import { Product } from '../interface/product';

/** Something created on the device which the server doesn't have yet. */
export type NewItem = (
  | { kind: 'category'; item: Category }
  | { kind: 'product'; item: Product }
  | { kind: 'list'; item: List }
) & {
  /** Code from the server when it refused the item, e.g. a taken name. */
  conflict?: string;
};

const STORAGE_KEY = 'outbox';
/** Then the item waits on the device, so a sleeping server doesn't hold the user. */
const REQUEST_TIMEOUT = 10000;

/** Id in the format of the database, so the item can be used before it is sent. */
export function newObjectId(): string {
  const time = Math.floor(Date.now() / 1000).toString(16);
  const random = crypto.getRandomValues(new Uint8Array(8));
  return (
    time + [...random].map((byte) => byte.toString(16).padStart(2, '0')).join('')
  );
}

/** New categories, products and lists waiting to be sent. */
@Injectable({ providedIn: 'root' })
export class OutboxService {
  private newItems = signal<NewItem[]>(this.read());

  readonly items = this.newItems.asReadonly();
  readonly pendingIds = computed(
    () => new Set(this.newItems().map(({ item }) => item._id)),
    { equal: (a, b) => a.size === b.size && [...a].every((_id) => b.has(_id)) },
  );
  readonly products = computed(() =>
    this.newItems().flatMap((entry) =>
      entry.kind === 'product' ? [entry.item] : [],
    ),
  );
  readonly categories = computed(() =>
    this.newItems().flatMap((entry) =>
      entry.kind === 'category' ? [entry.item] : [],
    ),
  );
  readonly lists = computed(() =>
    this.newItems().flatMap((entry) =>
      entry.kind === 'list' ? [entry.item] : [],
    ),
  );
  /** Refused by the server; they wait for a decision of the user. */
  readonly conflicts = computed(() =>
    this.newItems().filter(({ conflict }) => conflict),
  );
  /** Emits when an item starts waiting. */
  readonly added = new Subject<void>();

  constructor() {
    // Changed in another browser tab.
    window.addEventListener('storage', ({ key }) => {
      if (key === STORAGE_KEY || key === null) this.reload();
    });
  }

  /**
   * Sends a new item, or keeps it for later when there is no connection.
   * `findTaken` looks for the same name or color on the device.
   */
  create<T extends NewItem['item']>(
    entry: NewItem & { item: T },
    request: Observable<T>,
    findTaken: () => string | null,
  ): Observable<T> {
    const keep = defer(() => {
      const error = findTaken();
      if (error) return throwError(() => ({ status: 400, error }));
      if (!this.write([...this.read(), entry])) {
        return throwError(() => ({ error: 'storage_full' }));
      }
      this.added.next();
      return of(entry.item);
    });

    return defer(() => {
      if (!navigator.onLine || this.waitsForCategory(entry)) return keep;
      return request.pipe(
        timeout(REQUEST_TIMEOUT),
        // 400 is an answer from the server; anything else is a lost connection.
        catchError((error) =>
          error.status === 400 ? throwError(() => error) : keep,
        ),
      );
    });
  }

  /** The category has to be on the server before its products. */
  waitsForCategory(entry: NewItem): boolean {
    return (
      entry.kind === 'product' &&
      this.pendingIds().has(entry.item.categoryId?._id ?? '')
    );
  }

  remove(_id: string): void {
    this.write(this.read().filter(({ item }) => item._id !== _id));
  }

  setConflict(_id: string, conflict: string): void {
    this.change((entry) =>
      entry.item._id === _id ? { ...entry, conflict } : entry,
    );
  }

  /** Lets the item be sent again, with a new name or color. */
  retry(_id: string, change: { name?: string; color?: string }): void {
    this.change((entry) =>
      entry.item._id === _id
        ? ({
            ...entry,
            item: { ...entry.item, ...change },
            conflict: undefined,
          } as NewItem)
        : entry,
    );
  }

  changeProducts(change: (product: Product) => Product): void {
    this.change((entry) =>
      entry.kind === 'product'
        ? { ...entry, item: change(entry.item) }
        : entry,
    );
  }

  private change(change: (entry: NewItem) => NewItem): void {
    this.write(this.read().map(change));
  }

  /** Leaves out products the server doesn't know yet. */
  withoutPending(changes: ListChanges): ListChanges {
    return {
      ...changes,
      upsert: changes.upsert.filter(({ _id }) => !this.pendingIds().has(_id)),
    };
  }

  reload(): void {
    this.newItems.set(this.read());
  }

  private read(): NewItem[] {
    try {
      const items = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '');
      return Array.isArray(items) ? items : [];
    } catch {
      return [];
    }
  }

  private write(items: NewItem[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      this.newItems.set(items);
      return true;
    } catch {
      return false;
    }
  }
}
