import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'https://ubaya.fun/hybrid/160424131/simobile_api';

  constructor(private http: HttpClient) { }

  private fixProduct(p: any): any {
    return {
      ...p,
      stok: Number(p.stok),
      HargaBeli: Number(p.HargaBeli),
      HargaJual: Number(p.HargaJual),
      diskon: p.diskon !== null && p.diskon !== undefined ? Number(p.diskon) : 0
    };
  }

  private fixTransaction(t: any): any {
    return {
      ...t,
      totalAmount: Number(t.totalAmount),
      customer: { ...t.customer, id: Number(t.customer?.id) },
      items: (t.items || []).map((i: any) => ({
        ...i,
        quantity: Number(i.quantity),
        product: { ...i.product, HargaJual: Number(i.product?.HargaJual) }
      }))
    };
  }

  private formHeaders() {
    return new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
  }


  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/products.php`)
      .pipe(map(list => list.map(p => this.fixProduct(p))));
  }

  getProductById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/product_detail.php?id=${id}`)
      .pipe(map(p => this.fixProduct(p)));
  }

  addProduct(product: any): Observable<any> {
    const body = new URLSearchParams();
    body.set('name', product.name);
    body.set('stok', String(product.stok));
    body.set('HargaBeli', String(product.HargaBeli));
    body.set('HargaJual', String(product.HargaJual));
    body.set('gambar', product.gambar || '');
    body.set('diskon', String(product.diskon || 0));
    return this.http.post<any>(`${this.apiUrl}/new_product.php`, body.toString(),
      { headers: this.formHeaders() });
  }

  updateProduct(id: string, product: any): Observable<any> {
    const body = new URLSearchParams();
    body.set('id', String(id));
    body.set('name', product.name);
    body.set('stok', String(product.stok));
    body.set('HargaBeli', String(product.HargaBeli));
    body.set('HargaJual', String(product.HargaJual));
    body.set('gambar', product.gambar || '');
    body.set('diskon', String(product.diskon || 0));
    return this.http.post<any>(`${this.apiUrl}/update_product.php`, body.toString(),
      { headers: this.formHeaders() });
  }

  deleteProduct(id: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('id', String(id));
    return this.http.post<any>(`${this.apiUrl}/delete_product.php`, body.toString(),
      { headers: this.formHeaders() });
  }

  getTransactions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/transactions.php`)
      .pipe(map(list => list.map(t => this.fixTransaction(t))));
  }

  getTransactionById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/transaction_detail.php?id=${id}`)
      .pipe(map(t => this.fixTransaction(t)));
  }

  addTransaction(transaction: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/new_transaction.php`, transaction);
  }
}