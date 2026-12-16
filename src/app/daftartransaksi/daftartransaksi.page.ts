import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-daftartransaksi',
  templateUrl: './daftartransaksi.page.html',
  styleUrls: ['./daftartransaksi.page.scss'],
  standalone: false,
})
export class DaftarTransaksiPage implements OnInit {

  transaksiList: any[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.loadTransaksi();
  }

  loadTransaksi() {
    this.loading = true;
    this.errorMessage = '';

    this.transaksiService.getTransactions().subscribe({
      next: (data) => {
        this.transaksiList = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil transaksi:', error);
        this.errorMessage = 'Gagal mengambil data transaksi.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}