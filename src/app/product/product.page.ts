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

  // No. 6: mode offline
  isLoading: boolean = false;
  isOffline: boolean = false;

  constructor(
    private product: Product,
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  //ini untuk filter produk berdasarkan nama
  filterProducts() {
    this.filterProduk = this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  //ini untuk membagi produk menjadi beberapa kolom
  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  //dipanggil saat internet nyala lagi -> sinkron otomatis (No. 6)
  private onOnline = () => {
    alert('Koneksi internet kembali. Menyinkronkan data produk...');
    this.loadData();
  };

  //dipanggil saat internet putus -> langsung tampilkan banner offline
  private onOffline = () => {
    this.isOffline = true;
    this.cdr.markForCheck();
  };

  ngOnInit() {
    // pasang listener online/offline (data diambil di ionViewWillEnter)
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
  }

  //dipanggil setiap halaman dibuka (Week 9 slide 15)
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
    console.log('Status offline:', this.product.isOffline);
    console.log('Data produk dari service:', this.product.products);

    this.products = this.product.products;
    this.isOffline = this.product.isOffline;

    this.filterProducts();

     console.log('Data produk di halaman:', this.products);
     console.log('Jumlah produk:', this.products.length);

    this.isLoading = false;
    this.cdr.markForCheck();
  }

  //ini untuk menambahkan produk ke keranjang
  tambahKeranjang(p: any) {
    const produkFormatted = {
      id: p.id,
      nama: p.name,
      HargaJual: p.HargaJual,
    };

    this.transaksiService.addToCart(produkFormatted, 1);
    alert(p.name + ' berhasil ditambahkan ke keranjang!');
  }

  //ini untuk hapus produk (No. 3)
  hapusProduk(p: any) {
    if (!confirm('Hapus produk "' + p.name + '"?')) {
      return;
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    this.product.deleteProduct(p.id).subscribe({
      next: (response: any) => {
        if (response.result === 'success') {
          alert('Produk berhasil dihapus');
          this.loadData();   // ambil ulang data terbaru dari server (+ update cache)
        } else {
          this.isLoading = false;
          this.cdr.markForCheck();
          alert(response.message ?? 'Gagal menghapus produk');
        }
      },
      error: () => {
        this.isLoading = false;
        this.cdr.markForCheck();
        alert('Gagal menghapus produk. Periksa koneksi internet.');
      }
    });
  }
}