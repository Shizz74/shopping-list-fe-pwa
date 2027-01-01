import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Product, ProductFormValue } from '../interface/product'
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
import { CategoryService } from './category.service';
import { env } from '../../environments/environment'

/** How much one tap adds; the same values as in the backend. */
const AMOUNT_BY_UNIT: Record<string, number> = {
  sztuk: 1,
  kilogramów: 1,
  gram: 100,
};

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private outbox = inject(OutboxService);
  private categoryService = inject(CategoryService);

  constructor(
    private http: HttpClient
  ) { }

  private request = this.http.get<Product[]>(env.apiUrl + '/products');

  /** The copy from the device first, then products from the server. */
  getAllProducts(): Observable<Product[]> {
    return cacheThenFetch('products', this.request).pipe(
      map((products) => addMissing(products, this.outbox.products())),
    );
  }

  /** Only from the server; fails without internet. */
  fetchProducts(): Observable<Product[]> {
    return fetchToCache('products', this.request).pipe(
      map((products) => addMissing(products, this.outbox.products())),
    );
  }

  /** Without internet the product waits on the device and is sent later. */
  saveProduct({ name, unit, categoryId }: ProductFormValue): Observable<Product> {
    const category = this.categoryService
      .storedCategories()
      ?.find(({ _id }) => _id === categoryId);
    const item: Product = {
      _id: newObjectId(),
      name,
      unit,
      amount: AMOUNT_BY_UNIT[unit],
      amountToBuy: 0,
      active: true,
      categoryId: { name: '', color: '', ...category, _id: categoryId },
    };
    return this.outbox.create({ kind: 'product', item }, this.send(item), () =>
      addMissing(
        readCache<Product>('products') ?? [],
        this.outbox.products(),
      ).some((product) => product.name === name && product._id !== item._id)
        ? 'product_exist'
        : null,
    );
  }

  /** Can be repeated: the server saves a product with the same id only once. */
  send({ _id, name, unit, categoryId }: Product): Observable<Product> {
    return this.http
      .post<Product>(`${env.apiUrl}/product`, {
        _id,
        name,
        unit,
        categoryId: categoryId?._id,
      })
      .pipe(
        tap((saved) =>
          updateCache<Product>('products', (products) =>
            addMissing(products, [saved]),
          ),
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
