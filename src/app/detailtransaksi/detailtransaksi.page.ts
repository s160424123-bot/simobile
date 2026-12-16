import { ActivatedRoute } from '@angular/router';
import { Transaksi, Transaction } from '../transaksi';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-detailtransaksi',
  templateUrl: './detailtransaksi.page.html',
  styleUrls: ['./detailtransaksi.page.scss'],
  standalone: false,
})
export class DetailtransaksiPage implements OnInit {

  transaction: Transaction | undefined;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private transaksiService: Transaksi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    //ambil id transaksi dari route parameter
    const trxId = this.route.snapshot.paramMap.get('id');

    if (trxId) {
      this.loadTransaction(trxId);
    }
  }

  loadTransaction(id: string) {
    this.loading = true;
    this.errorMessage = '';

       this.transaksiService.getTransactionById(id).subscribe({
      next: (data) => {
        this.transaction = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil detail transaksi:', error);
        this.errorMessage = 'Gagal mengambil detail transaksi.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
