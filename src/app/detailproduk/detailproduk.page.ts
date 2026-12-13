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

  id: any;
  products: any;
  jumlah: number = 1;
  animasiKeranjang = false;

  constructor(
    private route: ActivatedRoute,
    private transaksi: Transaksi,
    private product: Product,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadProduk();
  }

  loadProduk() {
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
      this.products = null;
      this.jumlah = 1;

      this.product.getProducts().subscribe((data: any) => {
        this.products = data.find((p: any) => Number(p.id) === this.id);

        console.log('ID route:', this.id);
        console.log('Produk ditampilkan:', this.products);

         this.cdr.detectChanges();
      });
    });
  }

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

    this.transaksi.addToCart(produkFormatted, this.jumlah);

    this.animasiKeranjang = true;

    this.router.navigate(['/keranjang']);
  }
}