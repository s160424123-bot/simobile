import { Product } from '../product';
import { Component, OnInit } from '@angular/core';
import { Transaksi } from '../transaksi'; // <-- PERBAIKAN: Import service Transaksi yang benar
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false,
})
export class ProductPage implements OnInit {
  products: any[] = [];

  constructor(private product: Product, private transaksiService: Transaksi) { }

  filterProduk: any[] = [];
  searchTerm: string = '';
  //ini untuk filter produk berdasarkan nama
  //searchterm itu input dari user, kalo user ngetik nama produk, maka searchterm akan diisi dengan nama produk itu
  //tolowercase = ubah semua huruf dr inputan user jadi huruf kecil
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

  ngOnInit() {
    //ambil data produk dari service product
    this.products = this.product.products;
    //ini untuk menampilkan semua produk saat pertama kali halaman di load
    this.filterProduk = this.products;
  }
  //ini untuk menambahkan produk ke keranjang
  tambahKeranjang(p: any) {
    const produkFormatted = {
      id: p.id || p.name,
      nama: p.name,
      hargaJual: p.hargaJual || p.HargaJual || p.price || 0
    }

    //ini untuk menambahkan produk ke keranjang menggunakan service Transaksi
    this.transaksiService.addToCart(produkFormatted, 1);
    alert(p.name + ' berhasil ditambahkan ke keranjang!');
  }
}