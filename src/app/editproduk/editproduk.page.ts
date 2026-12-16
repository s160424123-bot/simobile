import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Product } from '../product';

@Component({
  selector: 'app-editproduk',
  templateUrl: './editproduk.page.html',
  styleUrls: ['./editproduk.page.scss'],
  standalone: false,
})
export class EditprodukPage implements OnInit {
  id: string = '';

  new_name: string = '';
  new_hargaBeli: number = 0;
  new_hargaJual: number = 0;
  new_stok: number = 0;

  // camera
  imageType: string = 'URL';
  new_url: string = '';        // gambar lama / URL baru
  base64: string = '';         // foto baru dari kamera
  CameraSource = CameraSource;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private route: ActivatedRoute,
    private productservice: Product,
    private router: Router,
    private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    //ambil id produk dari route parameter
    this.route.params.subscribe(params => {
      this.id = params['id'];
      this.loadProduct();
    });
  }

  //ambil data produk dari server (offline -> dari cache IndexedDB)
  loadProduct() {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.productservice.getProductById(this.id).subscribe({
      next: (produk: any) => {
        this.isLoading = false;
        if (!produk) {
          this.errorMessage = 'Produk tidak ditemukan.';
          this.cdr.markForCheck();
          return;
        }
        this.new_name = produk.name;
        this.new_hargaBeli = produk.HargaBeli;
        this.new_hargaJual = produk.HargaJual;
        this.new_stok = produk.stok;
        this.new_url = produk.gambar ?? '';   // foto lama
        this.cdr.markForCheck();
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Gagal mengambil data produk. Periksa koneksi internet.';
        this.cdr.markForCheck();
      }
    });
  }

  // cek izin kamera (soal No. 5)
  async cekIzinKamera(): Promise<boolean> {
    try {
      const status = await Camera.checkPermissions();
      if (status.camera === 'denied') {
        alert('Izin kamera ditolak.\nAktifkan izin kamera di pengaturan browser/HP, atau gunakan "Pilih dari Galeri".');
        return false;
      }
      return true;
    } catch (e) {
      return true;
    }
  }

  // ambil foto dari kamera / galeri
  async captureImage(source: CameraSource) {
    if (source === CameraSource.Camera) {
      const diizinkan = await this.cekIzinKamera();
      if (!diizinkan) return;
    }

    try {
      const image = await Camera.getPhoto({
        quality: 50,
        width: 800,          // perkecil supaya tidak ditolak server
        resultType: CameraResultType.Base64,
        source: source,
      });
      this.base64 = 'data:image/png;base64,' + image.base64String;
      this.cdr.markForCheck();
    } catch (error: any) {
      const pesan = (error?.message ?? '').toLowerCase();
      if (pesan.includes('cancel')) return;
      if (pesan.includes('denied') || pesan.includes('permission')) {
        alert('Akses kamera ditolak. Izinkan akses kamera lalu coba lagi, atau pilih dari galeri.');
      } else {
        alert('Gagal mengambil foto: ' + (error?.message ?? error));
      }
    }
  }

  //ini untuk update produk
  updateproduk() {
    if (this.new_name == '') { alert('Nama produk wajib diisi'); return; }
    if (this.new_hargaBeli <= 0) { alert('Harga beli harus lebih dari 0'); return; }
    if (this.new_hargaJual <= 0) { alert('Harga jual harus lebih dari 0'); return; }
    if (this.new_stok < 0) { alert('Stok tidak boleh kurang dari 0'); return; }

    this.isLoading = true;

    // pilih Camera + ada foto baru -> upload dulu
    if (this.imageType == 'Camera' && this.base64 != '') {
      const namaFile = 'produk_' + Date.now();

      this.productservice.uploadImage(namaFile, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            // pakai nama file dari server (bisa .png atau .jpg)
            this.new_url = 'https://ubaya.fun/hybrid/160424131/simobile_api/images/' + response.filename;
            this.simpanUpdate();
          } else {
            this.gagal('Upload foto gagal: ' + (response.message ?? response.error ?? 'tidak diketahui'));
          }
        },
        error: () => this.gagal('Upload foto gagal. Periksa koneksi internet.')
      });
    } else {
      // tidak ada foto baru -> pakai gambar lama / URL yang diketik
      this.simpanUpdate();
    }
  }

  // simpan ke server lewat update_product.php
  simpanUpdate() {
    const produk = {
      name: this.new_name,
      HargaBeli: this.new_hargaBeli,
      HargaJual: this.new_hargaJual,
      stok: this.new_stok,
      gambar: this.new_url || undefined
    };

    this.productservice.updateProduct(this.id, produk).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.cdr.detectChanges();
        if (response?.result === 'error') {
          alert(response.message ?? 'Gagal mengubah produk');
          return;
        }
        alert('Produk berhasil diubah');
        this.router.navigate(['/product']);
      },
      error: (error: any) => {
        console.error('Gagal update produk:', error);
        this.gagal('Gagal mengubah produk. Periksa koneksi internet.');
      }
    });
  }

  gagal(pesan: string) {
    this.isLoading = false;
    this.cdr.markForCheck();
    alert(pesan);
  }
}