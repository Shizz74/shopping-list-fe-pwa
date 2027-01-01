import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Product, ProductFormValue } from '../interface/product'
import { env } from '../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(
    private http: HttpClient
  ) { }

  getAllProducts() {
    return this.http.get<Product[]>(env.apiUrl + '/products');
  }

  saveProduct(body: ProductFormValue){
    return this.http.post<Product>(`${env.apiUrl}/product`, body);
  }

  deleteProduct(_id: string){
    return this.http.delete(`${env.apiUrl}/product/${_id}`)
  }

  getSpecProduct(_id: string) {
    return this.http.get<ProductFormValue>(`${env.apiUrl}/product/${_id}`)
  }

  editProduct(_id: string, body: ProductFormValue){
    return this.http.put(`${env.apiUrl}/product/update/${_id}`, body);
  }
}
