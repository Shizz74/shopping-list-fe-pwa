import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { List, ListChanges } from '../interface/list'
import { env } from '../../environments/environment'
import { defer, Observable } from 'rxjs';
import { finalize, shareReplay, tap } from 'rxjs/operators';
import { cacheThenFetch, readCache, updateCache } from '../offline/local-cache';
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

  private saves = new Map<string, ListSave>();

  constructor(
    private http: HttpClient
  ) { }

  getAllLists(): Observable<List[]> {
    return cacheThenFetch('lists', this.http.get<List[]>(env.apiUrl + '/lists'));
  }

  saveList(body: List){
    return this.http.post<List>(`${env.apiUrl}/list`, body).pipe(
      tap((list) => updateCache<List>('lists', (lists) => [...lists, list])),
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
    return readCache<List>('lists')?.find((list) => list._id === _id) ?? null;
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
