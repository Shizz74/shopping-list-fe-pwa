import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';

import { List, ListChanges } from '../interface/list'
import { env } from '../../environments/environment'
import { defer, Observable } from 'rxjs';
import { finalize, map, shareReplay, tap } from 'rxjs/operators';
import {
  addMissing,
  fetchToCache,
  updateCache,
  watchCache,
} from '../offline/local-cache';
import { newObjectId, OutboxService } from '../offline/outbox.service';
import { Product } from '../interface/product';

/** A save which hasn't been answered yet. */
export interface ListSave {
  changes: ListChanges;
  list: Observable<List>;
}

@Injectable({
  providedIn: 'root'
})
export class ListsService {

  private outbox = inject(OutboxService);
  private saves = new Map<string, ListSave>();

  constructor(
    private http: HttpClient
  ) { }

  private request = this.http.get<List[]>(env.apiUrl + '/lists');

  /** The copy from the device, always current; null when there is none. */
  readonly lists = computed<List[] | null>(() => {
    const added = this.outbox.lists();
    const lists = watchCache<List>('lists');
    return lists || added.length ? addMissing(lists ?? [], added) : null;
  });

  /** Only from the server; fails without internet. */
  fetchLists(): Observable<List[]> {
    return fetchToCache('lists', this.request).pipe(
      map((lists) => addMissing(lists, this.outbox.lists())),
    );
  }

  /** Without internet the list waits on the device and is sent later. */
  saveList({ name }: Pick<List, 'name'>): Observable<List> {
    const item: List = {
      _id: newObjectId(),
      name,
      products: [],
      date: new Date().toISOString(),
    };
    return this.outbox.create({ kind: 'list', item }, this.send(item), () =>
      this.storedLists().some(
        (list) => list.name === name && list._id !== item._id,
      )
        ? 'list_exist'
        : null,
    );
  }

  /** Can be repeated: the server saves a list with the same id only once. */
  send({ _id, name }: List): Observable<List> {
    return this.http
      .post<List>(`${env.apiUrl}/list`, { _id, name })
      .pipe(
        tap((saved) =>
          updateCache<List>('lists', (lists) => addMissing(lists, [saved])),
        ),
      );
  }

  deleteList(_id: string){
    return this.http.delete(`${env.apiUrl}/list/${_id}`).pipe(
      tap(() =>
        updateCache<List>('lists', (lists) =>
          lists.filter((list) => list._id !== _id),
        ),
      ),
    );
  }

  /** Null when the list doesn't exist (any more). */
  getSpecList(_id: string): Observable<List | null> {
    return this.http.get<List | null>(`${env.apiUrl}/list/${_id}`);
  }

  /** Only the copy from the device; null when there is none. */
  storedList(_id: string): List | null {
    return this.storedLists().find((list) => list._id === _id) ?? null;
  }

  private storedLists(): List[] {
    return this.lists() ?? [];
  }

  editList(_id: string, body: List){
    return this.http.put(`${env.apiUrl}/list/update/${_id}`, body);
  }

  addProductToList(_id: string, body: Product[]){
    return this.http.put(`${env.apiUrl}/list/add-product/${_id}`, body);
  }

  /** Saves only the changed products and returns the current list. */
  patchProducts(_id: string, changes: ListChanges): Observable<List> {
    return defer(() => {
      const list = this.http
        .patch<List>(`${env.apiUrl}/list/${_id}/products`, changes)
        .pipe(
          finalize(() => this.saves.delete(_id)),
          shareReplay({ bufferSize: 1, refCount: true }),
        );
      this.saves.set(_id, { changes, list });
      return list;
    });
  }

  currentSave(_id: string): ListSave | undefined {
    return this.saves.get(_id);
  }

  /**
   * Replaces the copy on the device; null removes it. Left to the caller,
   * because an answer can arrive late and be older than the copy.
   */
  storeList(_id: string, list: List | null): void {
    updateCache<List>('lists', (lists) => [
      ...lists.filter((item) => item._id !== _id),
      ...(list ? [list] : []),
    ]);
  }
}
