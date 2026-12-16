import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, firstValueFrom, from, map, catchError } from 'rxjs';
import { ApiService } from './services/api';
import { Dexieservice, ProdukCache } from './dexieservice';

export interface ProductItem {
    id?: number;
    name: string;
    stok: number;
    HargaBeli: number;
    HargaJual: number;
    gambar?: string;
    diskon?: number;
}

@Injectable({
    providedIn: 'root'
})
export class Product {

    // upload foto ke server yang ada upload_image.php + folder images
    private uploadUrl = 'https://ubaya.fun/hybrid/160424131/simobile_api/upload_image.php';

    // diisi dari API (online) atau cache IndexedDB (offline)
    products: ProductItem[] = [];
    isOffline: boolean = false;

    constructor(
        private api: ApiService,          // No. 1 & 3
        private dex: Dexieservice,        // No. 6
        private http: HttpClient          // No. 5 (upload foto)
    ) { }

    //No. 6: online -> ambil dari API + simpan cache IndexedDB
    //       offline -> ambil dari cache IndexedDB
    async loadProducts(): Promise<boolean> {
        try {
            const data: any[] = await firstValueFrom(this.api.getProducts());

            this.products = data.map(p => ({
                id: +p.id,
                name: p.name,
                stok: p.stok,
                HargaBeli: p.HargaBeli,
                HargaJual: p.HargaJual,
                gambar: p.gambar || undefined,
                diskon: p.diskon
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

    //dipakai dashboard: getProducts().subscribe(...)
    getProducts(): Observable<ProductItem[]> {
        return from(this.loadProducts()).pipe(map(() => this.products));
    }

    //dipakai detailproduk & editproduk (id = id produk di database)
    //online -> product_detail.php, offline -> cari di cache IndexedDB
    getProductById(id: number | string): Observable<ProductItem | undefined> {
        return this.api.getProductById(String(id)).pipe(
            catchError(() => from(this.dex.ambilSemuaProduk()).pipe(
                map(list => list.find(p => p.id == +id))
            ))
        );
    }

    //No. 3: tambah produk ke server
    addProduct(produkBaru: ProductItem): Observable<any> {
        return this.api.addProduct(produkBaru);
    }

    //No. 3: update produk di server
    updateProduct(id: number | string, produk: ProductItem): Observable<any> {
        return this.api.updateProduct(String(id), produk);
    }

    //No. 3: hapus produk di server
    deleteProduct(id: number | string): Observable<any> {
        return this.api.deleteProduct(String(id));
    }

    //No. 5: upload foto base64 dari kamera (Week 10 slide 30)
    uploadImage(p_name: string, p_base64: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name);
        body.set('base64', p_base64);
        return this.http.post(this.uploadUrl, body.toString(), { headers });
    }
}