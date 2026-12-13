import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { Product } from '../product';

@Component({
  selector: 'app-editproduk',
  templateUrl: './editproduk.page.html',
  styleUrls: ['./editproduk.page.scss'],
  standalone: false,
})
export class EditprodukPage implements OnInit {

  id = 0;
  new_name: string = '';
  new_hargaBeli: number = 0;
  new_hargaJual: number = 0;
  new_stok: number = 0;

  constructor(
    private route: ActivatedRoute,
    private productservice: Product,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = +params['id'];

      this.productservice.getProducts().subscribe((data: any) => {

        const produk = data.find((p: any) => p.id == this.id);

        if (produk) {
          this.new_name = produk.name;
          this.new_hargaBeli = produk.HargaBeli;
          this.new_hargaJual = produk.HargaJual;
          this.new_stok = produk.stok;
          this.cdr.detectChanges();
        } else {
          alert('Produk tidak ditemukan!');
          this.router.navigate(['/product']);
        }

      });
    });
  }

  updateproduk() {
    if (this.new_name == '') {
      alert('Nama produk wajib diisi');
      return;
    }

    if (this.new_hargaBeli <= 0) {
      alert('Harga beli harus lebih dari 0');
      return;
    }

    if (this.new_hargaJual <= 0) {
      alert('Harga jual harus lebih dari 0');
      return;
    }

    if (this.new_stok < 0) {
      alert('Stok tidak boleh kurang dari 0');
      return;
    }

    this.productservice.updateProduct(
      this.id,
      this.new_name,
      this.new_hargaBeli,
      this.new_hargaJual,
      this.new_stok
    ).subscribe((response: any) => {
      alert('Produk berhasil diubah');
      this.router.navigate(['/product']);
    });
  }
}