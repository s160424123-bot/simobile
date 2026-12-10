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
  id = 0;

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

  constructor(private route: ActivatedRoute,
    private productservice: Product,
    private router: Router,
    private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    //ambil id produk dari route parameter
    this.route.params.subscribe(params => {
      this.id = +params['id'];

      //ambil datanya produk dari service product
      const produk = this.productservice.products[this.id];
      if (!produk) {
        alert('Produk tidak ditemukan');
        this.router.navigate(['/product']);
        return;
      }
      this.new_name = produk.name;
      this.new_hargaBeli = produk.HargaBeli;
      this.new_hargaJual = produk.HargaJual;
      this.new_stok = produk.stok;
      this.new_url = produk.gambar ?? '';   // foto lama
      this.cdr.markForCheck();
    });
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
      return true; // browser tidak support cek izin → error ditangkap di captureImage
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

    // pilih Camera + ada foto baru → upload dulu
    if (this.imageType == 'Camera' && this.base64 != '') {
      this.isLoading = true;
      const namaFile = 'produk_' + Date.now();

      this.productservice.uploadImage(namaFile, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.new_url = 'https://ubaya.cloud/hybrid/[NRP]/images/' + namaFile + '.png';
            this.simpanUpdate();
          } else {
            this.gagal('Upload foto gagal: ' + (response.error ?? ''));
          }
        },
        error: () => this.gagal('Upload foto gagal. Periksa koneksi internet.')
      });
    } else {
      // tidak ada foto baru → pakai gambar lama / URL yang diketik
      this.simpanUpdate();
    }
  }

  // service masih in-memory → langsung update (tanpa subscribe)
  simpanUpdate() {
    this.productservice.updateProduct(
      this.id,
      this.new_name,
      this.new_hargaBeli,
      this.new_hargaJual,
      this.new_stok,
      this.new_url
    );
    this.isLoading = false;
    this.cdr.markForCheck();
    alert('Produk berhasil diubah');
    this.router.navigate(['/product']);
  }

  gagal(pesan: string) {
    this.isLoading = false;
    this.cdr.markForCheck();
    alert(pesan);
  }
}