import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Product } from '../product';

@Component({
  selector: 'app-newproduk',
  templateUrl: './newproduk.page.html',
  styleUrls: ['./newproduk.page.scss'],
  standalone: false,
})
export class NewprodukPage implements OnInit {

  new_name: string = '';
  new_hargaBeli: number = 0;
  new_hargaJual: number = 0;
  new_stok: number = 0;
  new_diskon: number = 0;

  // camera (Week 10)
  imageType: string = 'URL';
  new_url: string = '';
  base64: string = '';
  CameraSource = CameraSource;
  isLoading: boolean = false;

  constructor(
    private productservice: Product,
    private route: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
  }

  // cek izin kamera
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
        resultType: CameraResultType.Base64,
        source: source,
      });
      this.base64 = 'data:image/png;base64,' + image.base64String;
      console.debug(this.base64);
      this.cdr.markForCheck();
    } catch (error: any) {
      const pesan = (error?.message ?? '').toLowerCase();
      if (pesan.includes('cancel')) {
        return;
      }
      if (pesan.includes('denied') || pesan.includes('permission')) {
        alert('Akses kamera ditolak. Izinkan akses kamera lalu coba lagi, atau pilih dari galeri.');
      } else {
        alert('Gagal mengambil foto: ' + (error?.message ?? error));
      }
    }
  }

  //ini untuk submit produk baru
  submitproduk() {
    if (this.new_name == '') { alert('Nama produk wajib diisi'); return; }
    if (this.new_hargaBeli <= 0) { alert('Harga beli harus lebih dari 0'); return; }
    if (this.new_hargaJual <= 0) { alert('Harga jual harus lebih dari 0'); return; }
    if (this.new_stok < 0) { alert('Stok tidak boleh kurang dari 0'); return; }
    if (this.new_diskon < 0) { alert('Diskon tidak boleh kurang dari 0'); return; }
    if (this.imageType == 'Camera' && this.base64 == '') {
      alert('Ambil foto produk dulu');
      return;
    }

    this.isLoading = true;

    if (this.imageType == 'Camera') {
      const namaFile = 'produk_' + Date.now();

      this.productservice.uploadImage(namaFile, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.new_url = 'https://ubaya.cloud/hybrid/160424123/images/' + namaFile + '.png';
            this.simpanProduk();   // upload sukses dulu, baru simpan produk
          } else {
            this.gagal('Upload foto gagal: ' + (response.error ?? ''));
          }
        },
        error: () => this.gagal('Upload foto gagal. Periksa koneksi internet.')
      });
    } else {
      this.simpanProduk();
    }
  }

  //simpan ke server lewat ApiService (format objek sama dengan punya teman)
  simpanProduk() {
    const produkBaru = {
      name: this.new_name,
      HargaBeli: this.new_hargaBeli,
      HargaJual: this.new_hargaJual,
      stok: this.new_stok,
      diskon: this.new_diskon,
      gambar: this.new_url || undefined
    };

    this.productservice.addProduct(produkBaru).subscribe({
      next: () => {
        this.isLoading = false;
        this.cdr.markForCheck();
        alert('Produk berhasil ditambahkan!');
        this.route.navigate(['/product']);
      },
      error: (error: any) => {
        console.error('Gagal menambahkan produk:', error);
        this.gagal('Gagal menambahkan produk. Periksa koneksi backend.');
      }
    });
  }

  gagal(pesan: string) {
    this.isLoading = false;
    this.cdr.markForCheck();
    alert(pesan);
  }
}