import { concat, defer, EMPTY, Observable, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';

// Copy of the server data kept on the device, so screens work without internet.
// Storage can be full or blocked; the app then works only online.

type CacheKey = 'lists' | 'products' | 'categories';

const storageKey = (key: CacheKey) => `cache-${key}`;
/** How many times each copy was changed by the user in this session. */
const changes = new Map<CacheKey, number>();

/** Returns null when nothing is stored yet. */
export function readCache<T>(key: CacheKey): T[] | null {
  try {
    const items = JSON.parse(localStorage.getItem(storageKey(key)) ?? '');
    return Array.isArray(items) ? items : null;
  } catch {
    return null;
  }
}

function writeCache<T>(key: CacheKey, items: T[]): void {
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(items));
  } catch {}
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

/**
 * Emits the stored copy at once and then the current items from the server.
 * Fails only when there is neither a copy nor a connection.
 */
export function cacheThenFetch<T>(
  key: CacheKey,
  request: Observable<T[]>,
): Observable<T[]> {
  return defer(() => {
    const cached = readCache<T>(key);
    const current = fetchToCache(key, request);
    return cached
      ? concat(of(cached), current.pipe(catchError(() => EMPTY)))
      : current;
  });
}
