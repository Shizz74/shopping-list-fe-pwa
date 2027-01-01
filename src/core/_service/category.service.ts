import { inject, Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";

import { Category, CategoryFormValue } from '../interface/category';
import { env } from '../../environments/environment'
import { List } from '../interface/list';
import { Product } from '../interface/product';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import {
  addMissing,
  cacheThenFetch,
  fetchToCache,
  readCache,
  updateCache,
} from '../offline/local-cache';
import { newObjectId, OutboxService } from '../offline/outbox.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private outbox = inject(OutboxService);

  constructor(
    private http: HttpClient
  ) { }

  private request = this.http.get<Category[]>(env.apiUrl + '/category');

  /** The copy from the device first, then categories from the server. */
  getAllCategories(): Observable<Category[]> {
    return cacheThenFetch('categories', this.request).pipe(
      map((categories) => addMissing(categories, this.outbox.categories())),
    );
  }

  /** Only from the server; fails without internet. */
  fetchCategories(): Observable<Category[]> {
    return fetchToCache('categories', this.request).pipe(
      map((categories) => addMissing(categories, this.outbox.categories())),
    );
  }

  /** Only the copy from the device; null when there is none. */
  storedCategories(): Category[] | null {
    const added = this.outbox.categories();
    const categories = readCache<Category>('categories');
    return categories || added.length
      ? addMissing(categories ?? [], added)
      : null;
  }

  /** Without internet the category waits on the device and is sent later. */
  saveCategory({ name, color }: CategoryFormValue): Observable<Category> {
    const item: Category = { _id: newObjectId(), name, color };
    return this.outbox.create({ kind: 'category', item }, this.send(item), () => {
      const others = (this.storedCategories() ?? []).filter(
        ({ _id }) => _id !== item._id,
      );
      if (others.some((other) => other.name === name)) return 'category_exist';
      return others.some((other) => other.color === color) ? 'color_exist' : null;
    });
  }

  /** Can be repeated: the server saves a category with the same id only once. */
  send({ _id, name, color }: Category): Observable<Category> {
    return this.http
      .post<Category>(`${env.apiUrl}/category`, { _id, name, color })
      .pipe(
        tap((saved) =>
          updateCache<Category>('categories', (categories) =>
            addMissing(categories, [saved]),
          ),
        ),
      );
  }

  /** A category with products needs `moveTo`, which takes them over. */
  deleteCategory(_id: string, moveTo?: Category) {
    const params = moveTo ? { moveTo: moveTo._id } : undefined;
    return this.http.delete(`${env.apiUrl}/category/${_id}`, { params }).pipe(
      tap(() => {
        updateCache<Category>('categories', (categories) =>
          categories.filter((category) => category._id !== _id),
        );
        if (moveTo) this.moveProducts(_id, moveTo);
      }),
    );
  }

  /** Repeats on the device what the server did, also for products not sent yet. */
  private moveProducts(_id: string, moveTo: Category): void {
    const move = (product: Product): Product =>
      product.categoryId?._id === _id
        ? { ...product, categoryId: moveTo }
        : product;
    updateCache<Product>('products', (products) => products.map(move));
    updateCache<List>('lists', (lists) =>
      lists.map((list) => ({ ...list, products: list.products.map(move) })),
    );
    this.outbox.changeProducts(move);
  }

  getSpecCat(_id: string) {
    return this.http.get<Category>(`${env.apiUrl}/category/${_id}`)
  }

  editCategory(_id: string, body: CategoryFormValue){
    return this.http.put(`${env.apiUrl}/category/update/${_id}`, body).pipe(
      tap(() => {
        updateCache<Category>('categories', (categories) =>
          categories.map((category) =>
            category._id === _id ? { ...category, ...body } : category,
          ),
        );
        this.updateProducts(_id, body);
      }),
    );
  }

  /** Stored products contain a copy of their category. */
  private updateProducts(_id: string, body: CategoryFormValue): void {
    updateCache<Product>('products', (products) =>
      products.map((product) =>
        product.categoryId?._id === _id
          ? { ...product, categoryId: { ...product.categoryId, ...body } }
          : product,
      ),
    );
  }
}
