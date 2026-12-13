import { Product } from '../product';
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false,
})
export class ProductPage implements OnInit, OnDestroy {
  products: any[] = [];
  filterProduk: any[] = [];
  searchTerm: string = '';

  isLoading: boolean = false;
  isOffline: boolean = false;

  constructor(
    private product: Product,
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  filterProducts() {
    this.filterProduk = this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  private onOnline = () => {
    alert('Koneksi internet kembali. Menyinkronkan data produk...');
    this.loadData();
  };

  private onOffline = () => {
    this.isOffline = true;
    this.cdr.markForCheck();
  };

  ngOnInit() {
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
  }

  ionViewWillEnter() {
    this.loadData();
  }

  ngOnDestroy() {
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  
  async loadData() {
    this.isLoading = true;
    this.cdr.markForCheck();

    await this.product.loadProducts();
    this.products = this.product.products;
    this.isOffline = this.product.isOffline;

    
    this.filterProducts();

    this.isLoading = false;
    this.cdr.markForCheck();
  }

  tambahKeranjang(p: any) {
    const produkFormatted = {
      id: p.id || p.name,
      nama: p.name,
      hargaJual: p.hargaJual || p.HargaJual || p.price || 0
    }

    this.transaksiService.addToCart(produkFormatted, 1);
    alert(p.name + ' berhasil ditambahkan ke keranjang!');
  }
}