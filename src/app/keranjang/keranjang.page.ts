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
    this.loadCart();
  }

  //ini untuk load data keranjang dan total harga
  loadCart() {

    this.cartItems = [...this.transaksiService.getCart()];

    this.total = this.transaksiService.getTotalAmount();

  }

  //hapus item dr keranjang
  hapusItem(index: number) {

    this.transaksiService.hapusDariCart(index);

    this.loadCart();

  }

  //ini untk konfirmasi transaksi dan menyimpan transaksi kedlm daftar transaksi
  konfirmasiTransaksi() {

    if (this.cartItems.length === 0) {
      alert('Keranjang masih kosong!');
      return;
    }

    const savedTrx = this.transaksiService.checkout();

    console.log('Transaksi tersimpan:', savedTrx);

    this.router.navigate(['/transaksi']);
  }

}