import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { Dexieservice, ProdukCache } from './dexieservice';

export interface ProductItem {
    id?: number;
    name: string;
    stok: number;
    HargaBeli: number;
    HargaJual: number;
    gambar?: string;
}

@Injectable({
    providedIn: 'root'
})
export class Product {

    private baseUrl = 'https://ubaya.cloud/hybrid/160424123/';

    products: ProductItem[] = [];
    isOffline: boolean = false;

    constructor(private http: HttpClient, private dex: Dexieservice) { }

    productList(): Observable<any> {
        return this.http.get(this.baseUrl + 'products.php');
    }

    async loadProducts(): Promise<boolean> {
        try {
            const data: any[] = await firstValueFrom(this.productList());

            this.products = data.map(p => ({
                id: +p.id,
                name: p.name,
                stok: +p.stok,
                HargaBeli: +p.harga_beli,
                HargaJual: +p.harga_jual,
                gambar: p.gambar || undefined
            }));

            await this.dex.simpanSemuaProduk(this.products as ProdukCache[]);
            this.isOffline = false;
        } catch (error) {
            console.error('Gagal ambil produk dari server, pakai cache IndexedDB', error);
            this.products = await this.dex.ambilSemuaProduk();
            this.isOffline = true;
        }
        return !this.isOffline;
    }

    uploadImage(p_name: string, p_base64: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name);
        body.set('base64', p_base64);
        return this.http.post(this.baseUrl + 'upload_image.php', body.toString(), { headers });
    }

    addProduct(
        p_name: string,
        p_hargaBeli: number,
        p_hargaJual: number,
        p_stok: number,
        p_gambar: string = ''
    ) {
        this.products.push({
            name: p_name,
            HargaBeli: p_hargaBeli,
            HargaJual: p_hargaJual,
            stok: p_stok,
            gambar: p_gambar || undefined
        });
    }

    updateProduct(
        id: number,
        p_name: string,
        p_hargaBeli: number,
        p_hargaJual: number,
        p_stok: number,
        p_gambar?: string
    ) {
        this.products[id] = {
            ...this.products[id],
            name: p_name,
            HargaBeli: p_hargaBeli,
            HargaJual: p_hargaJual,
            stok: p_stok,
            gambar: p_gambar ?? this.products[id].gambar
        };
    }

    getProducts() {
        return this.products;
    }
}