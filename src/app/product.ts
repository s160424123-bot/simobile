import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class Product {

    api = "https://ubaya.fun/hybrid/160424131/simobile_api/products.php";

    constructor(private http: HttpClient) { }

    getProducts(): Observable<any> {
        return this.http.get(this.api);
    }

    addProduct(p_name: string, p_hargaBeli: number, p_hargaJual: number, p_stok: number): Observable<any> {
        const data = {
            name: p_name,
            HargaBeli: p_hargaBeli,
            HargaJual: p_hargaJual,
            stok: p_stok,
            gambar: ""
        };

        return this.http.post(this.api, data);
    }

    updateProduct(id: number, p_name: string, p_hargaBeli: number, p_hargaJual: number, p_stok: number): Observable<any> {
        const data = {
            id: id,
            name: p_name,
            HargaBeli: p_hargaBeli,
            HargaJual: p_hargaJual,
            stok: p_stok,
            gambar: ""
        };

        return this.http.put(this.api, data);
    }

    deleteProduct(id: number): Observable<any> {
        const data = {
            id: id
        };

        return this.http.delete(this.api, { body: data });
    }
}
