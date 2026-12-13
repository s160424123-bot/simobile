import { Component, OnInit } from '@angular/core';
import { Transaksi } from '../transaksi';
import { Router } from '@angular/router';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {

  cartItems: any[] = [];
  total: number = 0;

  constructor(
    private transaksiService: Transaksi,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadCart();
  }

  ionViewWillEnter() {
    console.log('KERANJANG DIBUKA');
    this.loadCart();
  }

  loadCart() {
    this.cartItems = [...this.transaksiService.getCart()];
    this.total = this.transaksiService.getTotalAmount();

    console.log('CART DI HALAMAN:', this.cartItems);
    console.log('TOTAL:', this.total);
  }

  hapusItem(index: number) {

    this.transaksiService.hapusDariCart(index);

    this.loadCart();

  }
konfirmasiTransaksi() {

  if (this.cartItems.length === 0) {
    alert('Keranjang masih kosong!');
    return;
  }

  this.transaksiService.checkout().subscribe({
    next: (savedTrx) => {
      console.log('Transaksi berhasil disimpan:', savedTrx);

      this.transaksiService.clearCart();

      alert('Transaksi berhasil disimpan!');
      this.router.navigate(['/transaksi']);
    },
    error: (error) => {
      console.error('Gagal menyimpan transaksi:', error);
      alert('Gagal menyimpan transaksi. Periksa koneksi backend.');
    }
  });
}

}