
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/products`);
  }

getProductById(id: string): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/products/${id}`);
}

updateProduct(id: string, product: any): Observable<any> {
  return this.http.put<any>(
    `${this.apiUrl}/products/${id}`,
    product
  );
}

addProduct(product: any): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}/products`, product);
}

  getTransactions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/transactions`);
  }

  getTransactionById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/transactions/${id}`);
  }

  addTransaction(transaction: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/transactions`,
      transaction
    );
  }

}

