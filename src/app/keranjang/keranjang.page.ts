import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  loading: boolean = false;

  constructor(
    private transaksiService: Transaksi,
    private router: Router, private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.loadCart();
  }

  //ini untuk load data keranjang dan total harga
  loadCart() {

    this.cartItems = [...this.transaksiService.getCart()];

    this.total = this.transaksiService.getTotalAmount();
    this.cdr.detectChanges();

    console.log('CART DI HALAMAN:', this.cartItems);
    console.log('TOTAL:', this.total);

    this.cdr.detectChanges();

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

    this.loading = true;

    this.transaksiService.checkout().subscribe({
      next: (savedTrx) => {
        console.log('Transaksi berhasil disimpan:', savedTrx);

        this.transaksiService.clearCart();
        this.loading = false;
        this.cdr.detectChanges();

        alert('Transaksi berhasil disimpan!');
        this.router.navigate(['/transaksi']);
      },
      error: (error) => {
        console.error('Gagal menyimpan transaksi:', error);
        this.loading = false;
        this.cdr.detectChanges();
        alert('Gagal menyimpan transaksi. Periksa koneksi backend.');
      }
    });
  }

}