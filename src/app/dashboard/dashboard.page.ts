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

  produkTerlaris: string = '-';
  jumlahProduk: number = 0;
  totalTransaksiHariIni: number = 0;
  loadingProduk: boolean = false;
  loadingTransaksi: boolean = false;
  errorMessage: string = '';

  constructor(
    private productService: Product,
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    this.loadingProduk = true;
    this.loadingTransaksi = true;
    this.errorMessage = '';

    // produk: online dari API, offline dari cache IndexedDB (No. 6)
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.jumlahProduk = products.length;
        this.loadingProduk = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil produk:', error);
        this.errorMessage = 'Gagal mengambil data dari server.';
        this.loadingProduk = false;
        this.cdr.detectChanges();
      }
    });

    this.transaksiService.getTransactions().subscribe({
      next: (transactions) => {
        const hariIni = new Date();

        this.totalTransaksiHariIni = transactions.filter(transaksi => {
          const tanggalTransaksi = new Date(transaksi.date);

          return tanggalTransaksi.getDate() === hariIni.getDate() &&
            tanggalTransaksi.getMonth() === hariIni.getMonth() &&
            tanggalTransaksi.getFullYear() === hariIni.getFullYear();
        }).length;

        let jumlahTerjual: any = {};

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
        this.loadingTransaksi = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil transaksi:', error);
        this.errorMessage = 'Gagal mengambil data dari server.';
        this.loadingTransaksi = false;
        this.cdr.detectChanges();
      }
    });
  }
}