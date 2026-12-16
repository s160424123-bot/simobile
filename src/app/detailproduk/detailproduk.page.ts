import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { Product } from '../product';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-detailproduk',
  templateUrl: './detailproduk.page.html',
  styleUrls: ['./detailproduk.page.scss'],
  standalone: false,
})
export class DetailprodukPage implements OnInit {

  id: string = '';
  products: any;
  jumlah: number = 1;
  animasiKeranjang = false;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private transaksi: Transaksi,
    private product: Product,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = params['id'];
      this.loadProduct();
    });
  }

  loadProduct() {
    this.loading = true;
    this.errorMessage = '';

    this.product.getProductById(this.id).subscribe({
      next: (data) => {
        console.log('ID produk:', this.id);
        console.log('Data yang diterima:', data);
        this.products = data;

          console.log('Data products:', this.products);
      console.log('Nama produk:', this.products?.name);

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil produk:', error);
        this.errorMessage = 'Produk tidak ditemukan atau gagal dimuat.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  //ini untuk nmbh jumlah produk yg mw dibeli
  tambahKeranjang() {
    if (!this.products) {
      alert('Produk tidak ditemukan!');
      return;
    }

    if (this.jumlah > this.products.stok) {
      alert('Jumlah yang dipilih melebihi stok');
      return;
    }

    const produkFormatted = {
      id: this.products.id,
      nama: this.products.name,
      HargaJual: this.products.HargaJual
    };

    //ini nmbh produk ke kranjang
    this.transaksi.addToCart(produkFormatted, this.jumlah);

    this.animasiKeranjang = true;
    setTimeout(() => {
      this.router.navigate(['/keranjang']);
    }, 500);
  }
}