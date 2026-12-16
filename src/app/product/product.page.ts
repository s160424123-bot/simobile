import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Product } from '../product';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false,
})
export class ProductPage implements OnInit {

  products: any[] = [];
  filterProduk: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private product: Product,
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.errorMessage = '';

    this.product.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filterProducts();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil produk:', error);
        this.errorMessage = 'Gagal mengambil data produk.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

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

  tambahKeranjang(p: any) {
    const produkFormatted = {
      id: p.id,
      nama: p.name,
      HargaJual: p.HargaJual,
      diskon: p.diskon || 0,
    };

    this.transaksiService.addToCart(produkFormatted, 1);

    alert(p.name + ' berhasil ditambahkan ke keranjang!');
  }
}