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
    dashboardItems: any[] = [
        {
            title: 'Jumlah Produk',
            value: this.jumlahProduk
        },
        {
            title: 'Total transaksi hari ini',
            value: this.totalTransaksiHariIni
        },
        {
            title: 'Produk terlaris',
            value: this.produkTerlaris
        }
    ];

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


        // ambil data produk
        const products = this.productService.getProducts();
        this.jumlahProduk = products.length;

        // ambil data transaksi
        const transactions = this.transaksiService.getTransactions();

        console.log('TRANSAKSI DI DASHBOARD:', transactions);
        console.log('JUMLAH TRANSAKSI:', transactions.length);

        const hariIni = new Date();

        // hitung total transaksi hari ini
        this.totalTransaksiHariIni = transactions.filter(transaksi => {

            const tanggalTransaksi = new Date(transaksi.date);

            return tanggalTransaksi.getDate() === hariIni.getDate() &&
                tanggalTransaksi.getMonth() === hariIni.getMonth() &&
                tanggalTransaksi.getFullYear() === hariIni.getFullYear();

        }).length;

        console.log('TOTAL TRANSAKSI HARI INI:', this.totalTransaksiHariIni);

        // hitung produk terlaris
        let jumlahTerjual: any = [];

        // hitung jumlah produk terjual dari semua transaksi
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

        // cari produk dengan jumlah terjual terbanyak
        for (let namaProduk in jumlahTerjual) {

            if (jumlahTerjual[namaProduk] > jumlahTerbanyak) {
                jumlahTerbanyak = jumlahTerjual[namaProduk];
                produkTerlaris = namaProduk;
            }

        }

        // update produk terlaris
        this.produkTerlaris = produkTerlaris;

        this.cdr.detectChanges();
        
    }

    hapusItem(index: number) {

        this.dashboardItems.splice(index, 1);
    }
}