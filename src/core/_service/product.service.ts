import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Product, ProductFormValue } from '../interface/product'
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { cacheThenFetch, fetchToCache, readCache, updateCache } from '../offline/local-cache';
import { env } from '../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(
    private http: HttpClient
  ) { }

  private request = this.http.get<Product[]>(env.apiUrl + '/products');

  /** The copy from the device first, then products from the server. */
  getAllProducts(): Observable<Product[]> {
    return cacheThenFetch('products', this.request);
  }

  /** Only from the server; fails without internet. */
  fetchProducts(): Observable<Product[]> {
    return fetchToCache('products', this.request);
  }

  saveProduct(body: ProductFormValue){
    return this.http.post<Product>(`${env.apiUrl}/product`, body).pipe(
      tap((product) =>
        updateCache<Product>('products', (products) => [...products, product]),
      ),
    );
  }

  deleteProduct(_id: string){
    return this.http.delete(`${env.apiUrl}/product/${_id}`).pipe(
      tap(() =>
        updateCache<Product>('products', (products) =>
          products.filter((product) => product._id !== _id),
        ),
      ),
    );
  }

  getSpecProduct(_id: string) {
    return this.http.get<ProductFormValue>(`${env.apiUrl}/product/${_id}`)
  }

  editProduct(_id: string, body: ProductFormValue){
    return this.http
      .put<Product>(`${env.apiUrl}/product/update/${_id}`, body)
      .pipe(tap(({ amount }) => this.updateCopy(_id, { ...body, amount })));
  }

  private updateCopy(
    _id: string,
    { name, unit, amount, categoryId }: ProductFormValue & { amount: number },
  ): void {
    const category =
      readCache<NonNullable<Product['categoryId']>>('categories')?.find(
        (item) => item._id === categoryId,
      ) ?? null;
    updateCache<Product>('products', (products) =>
      products.map((product) =>
        product._id === _id
          ? { ...product, name, unit, amount, categoryId: category }
          : product,
      ),
    );
  }
}
