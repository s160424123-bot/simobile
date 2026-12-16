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
    //ambil id produk dari route parameter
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

  // cek izin kamera
  // async cekIzinKamera(): Promise<boolean> {
  //   try {
  //     const status = await Camera.checkPermissions();
  //     if (status.camera === 'denied') {
  //       alert('Izin kamera ditolak.\nAktifkan izin kamera di pengaturan browser/HP, atau gunakan "Pilih dari Galeri".');
  //       return false;
  //     }
  //     return true;
  //   } catch (e) {
  //     return true; // browser tidak support cek izin → error ditangkap di captureImage
  //   }
  // }

  // // ambil foto dari kamera / galeri
  // async captureImage(source: CameraSource) {
  //   if (source === CameraSource.Camera) {
  //     const diizinkan = await this.cekIzinKamera();
  //     if (!diizinkan) return;
  //   }

  //   try {
  //     const image = await Camera.getPhoto({
  //       quality: 50,
  //       resultType: CameraResultType.Base64,
  //       source: source,
  //     });
  //     this.base64 = 'data:image/png;base64,' + image.base64String;
  //     this.cdr.markForCheck();
  //   } catch (error: any) {
  //     const pesan = (error?.message ?? '').toLowerCase();
  //     if (pesan.includes('cancel')) return;
  //     if (pesan.includes('denied') || pesan.includes('permission')) {
  //       alert('Akses kamera ditolak. Izinkan akses kamera lalu coba lagi, atau pilih dari galeri.');
  //     } else {
  //       alert('Gagal mengambil foto: ' + (error?.message ?? error));
  //     }
  //   }
  // }

  // //ini untuk update produk
  // updateproduk() {
  //   if (this.new_name == '') { alert('Nama produk wajib diisi'); return; }
  //   if (this.new_hargaBeli <= 0) { alert('Harga beli harus lebih dari 0'); return; }
  //   if (this.new_hargaJual <= 0) { alert('Harga jual harus lebih dari 0'); return; }
  //   if (this.new_stok < 0) { alert('Stok tidak boleh kurang dari 0'); return; }

  //   // pilih Camera + ada foto baru → upload dulu
  //   if (this.imageType == 'Camera' && this.base64 != '') {
  //     this.isLoading = true;
  //     const namaFile = 'produk_' + Date.now();

  //     this.productservice.uploadImage(namaFile, this.base64).subscribe({
  //       next: (response: any) => {
  //         if (response.result === 'success') {
  //           this.new_url = 'https://ubaya.cloud/hybrid/[NRP]/images/' + namaFile + '.png';
  //           this.simpanUpdate();
  //         } else {
  //           this.gagal('Upload foto gagal: ' + (response.error ?? ''));
  //         }
  //       },
  //       error: () => this.gagal('Upload foto gagal. Periksa koneksi internet.')
  //     });
  //   } else {
  //     // tidak ada foto baru → pakai gambar lama / URL yang diketik
  //     this.simpanUpdate();
  //   }
  // }

  //   const updatedProduct = {
  //     ...this.productData,
  //     name: this.new_name,
  //     HargaBeli: this.new_hargaBeli,
  //     HargaJual: this.new_hargaJual,
  //     stok: this.new_stok,
  //     diskon: this.new_diskon
  //   };

  //   this.productservice.updateProduct(this.id, updatedProduct).subscribe({
  //     next: () => {
  //       alert('Produk berhasil diubah');
  //       this.router.navigate(['/product']);
  //     },
  //     error: (error) => {
  //       console.error('Gagal mengubah produk:', error);
  //       alert('Gagal mengubah produk.');
  //     }
  //   });
  // }
}