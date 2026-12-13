
import { Injectable } from '@angular/core';
import { ApiService } from './services/api';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Product {

  constructor(private api: ApiService) { }

  getProducts(): Observable<any[]> {
    return this.api.getProducts();
  }

  getProductById(id: string): Observable<any> {
  return this.api.getProductById(id);
}

updateProduct(id: string, product: any): Observable<any> {
  return this.api.updateProduct(id, product);
}

addProduct(product: any): Observable<any> {
  return this.api.addProduct(product);
}

}
