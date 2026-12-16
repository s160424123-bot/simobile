import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false,
})
export class TransaksiPage implements OnInit {

  // daftarTransaksi: any[] = [];

  // constructor(
  //   private transaksiServices: Transaksi,  private cdr: ChangeDetectorRef
  // ) { }
  // loading: boolean = false;
  // errorMessage: string = '';


  // ngOnInit() {
  //   this.loadRiwayat();
  // }

  // ionViewWillEnter() {
  //   this.loadRiwayat();
  // }

  // loadRiwayat() {
  //   this.daftarTransaksi = [...this.transaksiServices.getTransactions()];

  //   console.log('RIWAYAT TRANSAKSI:', this.daftarTransaksi);
  //   console.log('JUMLAH RIWAYAT:', this.daftarTransaksi.length);
  //   this.cdr.detectChanges();
  //   this.loading = true;
  //   this.errorMessage = '';

  //   this.transaksiServices.getTransactions().subscribe({
  //     next: (data) => {
  //       this.daftarTransaksi = data;
  //       this.loading = false;
  //       this.cdr.detectChanges();
  //     },
  //     error: (error) => {
  //       console.error('Gagal mengambil riwayat transaksi:', error);
  //       this.errorMessage = 'Gagal mengambil riwayat transaksi.';
  //       this.loading = false;
  //       this.cdr.detectChanges();
  //     }
  //   });
  // }


  daftarTransaksi: any[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private transaksiServices: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadRiwayat();
  }

  ionViewWillEnter() {
    this.loadRiwayat();
  }

  loadRiwayat() {
    this.loading = true;
    this.errorMessage = '';

    this.transaksiServices.getTransactions().subscribe({
      next: (data) => {
        this.daftarTransaksi = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil riwayat transaksi:', error);
        this.errorMessage = 'Gagal mengambil riwayat transaksi.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}