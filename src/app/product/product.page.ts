import { Product } from '../product';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaksi } from '../transaksi';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false,
})
export class ProductPage implements OnInit {
  products: any[] = [];

  constructor(
    private product: Product,
    private transaksiService: Transaksi, private cdr: ChangeDetectorRef
  ) { }

  filterProduk: any[] = [];
  searchTerm: string = '';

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

  ngOnInit() {
    this.product.getProducts().subscribe((data: any) => {
      this.products = data;
      this.filterProduk = this.products;
      this.cdr.detectChanges();
    });
  }

  hapusProduk(p: any) {
    const konfirmasi = confirm('Apakah kamu yakin ingin menghapus produk ' + p.name + '?');

    if (konfirmasi) {
      this.product.deleteProduct(Number(p.id)).subscribe({
        next: (response: any) => {
          alert('Produk berhasil dihapus');

          this.product.getProducts().subscribe((data: any) => {
            this.products = data;
            this.filterProducts();
            this.cdr.detectChanges();
          });
        },
        error: (error: any) => {
          console.log('Error API:', error);
          console.log('Response error:', error.error);
          alert('Gagal menghapus produk');
        }
      });
    }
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