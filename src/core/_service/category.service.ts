import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";

import { Category, CategoryFormValue } from '../interface/category';
import { env } from '../../environments/environment'
import { Product } from '../interface/product';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { cacheThenFetch, fetchToCache, readCache, updateCache } from '../offline/local-cache';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(
    private http: HttpClient
  ) { }

  private request = this.http.get<Category[]>(env.apiUrl + '/category');

  /** The copy from the device first, then categories from the server. */
  getAllCategories(): Observable<Category[]> {
    return cacheThenFetch('categories', this.request);
  }

  /** Only from the server; fails without internet. */
  fetchCategories(): Observable<Category[]> {
    return fetchToCache('categories', this.request);
  }

  /** Only the copy from the device; null when there is none. */
  storedCategories(): Category[] | null {
    return readCache<Category>('categories');
  }

  saveCategory(category: CategoryFormValue){
    return this.http.post<Category>(`${env.apiUrl}/category`, category).pipe(
      tap((saved) =>
        updateCache<Category>('categories', (categories) => [
          ...categories,
          saved,
        ]),
      ),
    );
  }

  deleteCategory(_id: string){
    return this.http.delete(`${env.apiUrl}/category/${_id}`).pipe(
      tap(() => {
        updateCache<Category>('categories', (categories) =>
          categories.filter((category) => category._id !== _id),
        );
        this.updateProducts(_id, () => null);
      }),
    );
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
        this.updateProducts(_id, (category) => ({ ...category, ...body }));
      }),
    );
  }

  /** Stored products contain a copy of their category. */
  private updateProducts(
    _id: string,
    change: (
      category: NonNullable<Product['categoryId']>,
    ) => Product['categoryId'],
  ): void {
    updateCache<Product>('products', (products) =>
      products.map((product) =>
        product.categoryId?._id === _id
          ? { ...product, categoryId: change(product.categoryId) }
          : product,
      ),
    );
  }
}
