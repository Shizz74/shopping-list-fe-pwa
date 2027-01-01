import { signal, WritableSignal } from '@angular/core';
import { defer, Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

// Copy of the server data kept on the device, so screens work without internet.
// Storage can be full or blocked; the copy then lasts only until the app is closed.

type CacheKey = 'lists' | 'products' | 'categories';

const storageKey = (key: CacheKey) => `cache-${key}`;
/** How many times each copy was changed by the user in this session. */
const changes = new Map<CacheKey, number>();
/** Copies which didn't fit in the storage. */
const memory = new Map<CacheKey, unknown[]>();
/** Grows with each new copy, so screens know when to read it again. */
const versions: Record<CacheKey, WritableSignal<number>> = {
  lists: signal<number>(0),
  products: signal<number>(0),
  categories: signal<number>(0),
};

// Changed in another browser tab.
window.addEventListener('storage', ({ key }) => {
  for (const name of Object.keys(versions) as CacheKey[]) {
    if (key === storageKey(name) || key === null) bump(name);
  }
});

function bump(key: CacheKey): void {
  versions[key].update((version) => version + 1);
}

/** Returns null when nothing is stored yet. */
export function readCache<T>(key: CacheKey): T[] | null {
  try {
    const items = JSON.parse(localStorage.getItem(storageKey(key)) ?? '');
    if (Array.isArray(items)) return items;
  } catch {}
  return (memory.get(key) as T[] | undefined) ?? null;
}

/** Like `readCache`, but a computed value using it follows later changes. */
export function watchCache<T>(key: CacheKey): T[] | null {
  versions[key]();
  return readCache<T>(key);
}

function writeCache<T>(key: CacheKey, items: T[]): void {
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(items));
    memory.delete(key);
  } catch {
    memory.set(key, items);
    try {
      localStorage.removeItem(storageKey(key)); // the old copy is out of date
    } catch {}
  }
  bump(key);
}

/** Adds items which are only on the device. */
export function addMissing<T extends { _id: string }>(
  items: T[],
  added: T[],
): T[] {
  const ids = new Set(items.map(({ _id }) => _id));
  return [...items, ...added.filter(({ _id }) => !ids.has(_id))];
}

/** Repeats in the copy a change already saved on the server. */
export function updateCache<T>(
  key: CacheKey,
  change: (items: T[]) => T[],
): void {
  changes.set(key, (changes.get(key) ?? 0) + 1);
  const items = readCache<T>(key);
  if (items) writeCache(key, change(items));
}

/** Gets items from the server and stores them. */
export function fetchToCache<T>(
  key: CacheKey,
  request: Observable<T[]>,
): Observable<T[]> {
  return defer(() => {
    const changesBefore = changes.get(key);
    return request.pipe(
      switchMap((items) => {
        // Something was saved in the meantime, so this answer may be too old.
        if (changes.get(key) !== changesBefore) return fetchToCache(key, request);
        writeCache(key, items);
        return of(items);
      }),
    );
  });
}
