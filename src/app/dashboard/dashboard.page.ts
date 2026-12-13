import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaksi } from '../transaksi';
import { Product } from '../product';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit {

  produkTerlaris: string = '';
  jumlahProduk: number = 0;
  totalTransaksiHariIni: number = 0;

  constructor(
    private productService: Product,
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {

    // Mengambil jumlah produk dari API
    this.productService.getProducts().subscribe((products: any) => {
      this.jumlahProduk = products.length;
      this.cdr.detectChanges();
    });

    // Mengambil data transaksi
    const transactions = this.transaksiService.getTransactions();

    console.log('TRANSAKSI DI DASHBOARD:', transactions);
    console.log('JUMLAH TRANSAKSI:', transactions.length);

    const hariIni = new Date().toDateString();

    this.totalTransaksiHariIni = transactions.filter(transaksi =>
      new Date(transaksi.date).toDateString() === hariIni
    ).length;

    console.log('TOTAL TRANSAKSI HARI INI:', this.totalTransaksiHariIni);

    let jumlahTerjual: any = [];

    transactions.forEach(transaksi => {
      transaksi.items.forEach(item => {

        const namaProduk = item.product.name || item.product.nama;

        if (jumlahTerjual[namaProduk]) {
          jumlahTerjual[namaProduk] += item.quantity;
        } else {
          jumlahTerjual[namaProduk] = item.quantity;
        }

      });
    });

    let produkTerlaris = '-';
    let jumlahTerbanyak = 0;

    for (let namaProduk in jumlahTerjual) {
      if (jumlahTerjual[namaProduk] > jumlahTerbanyak) {
        jumlahTerbanyak = jumlahTerjual[namaProduk];
        produkTerlaris = namaProduk;
      }
    }

    this.produkTerlaris = produkTerlaris;

    this.cdr.detectChanges();

    console.log('JUMLAH TERJUAL:', jumlahTerjual);
    console.log('PRODUK TERLARIS:', this.produkTerlaris);
  }
}