import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../product';

@Component({
  selector: 'app-editproduk',
  templateUrl: './editproduk.page.html',
  styleUrls: ['./editproduk.page.scss'],
  standalone: false,
})
export class EditprodukPage implements OnInit {

  id: string = '';
  productData: any;

  new_name: string = '';
  new_hargaBeli: number = 0;
  new_hargaJual: number = 0;
  new_stok: number = 0;
  new_diskon: number = 0;

  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private productservice: Product,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = params['id'];
      this.loadProduct();
    });
  }

  loadProduct() {
    this.loading = true;
    this.errorMessage = '';

    this.productservice.getProductById(this.id).subscribe({
      next: (data) => {
        this.productData = data;

        this.new_name = data.name;
        this.new_hargaBeli = data.HargaBeli;
        this.new_hargaJual = data.HargaJual;
        this.new_stok = data.stok;
        this.new_diskon = data.diskon || 0;

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Gagal mengambil produk:', error);
        this.errorMessage = 'Gagal mengambil data produk.';
        this.loading = false;
        this.cdr.detectChanges();
      }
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

    const updatedProduct = {
      ...this.productData,
      name: this.new_name,
      HargaBeli: this.new_hargaBeli,
      HargaJual: this.new_hargaJual,
      stok: this.new_stok,
      diskon: this.new_diskon
    };

    this.productservice.updateProduct(this.id, updatedProduct).subscribe({
      next: () => {
        alert('Produk berhasil diubah');
        this.router.navigate(['/product']);
      },
      error: (error) => {
        console.error('Gagal mengubah produk:', error);
        alert('Gagal mengubah produk.');
      }
    });
  }
}