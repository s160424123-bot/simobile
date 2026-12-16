# simobile

## Instalasi dan Menjalankan Aplikasi

```bash
git clone https://github.com/s160424123-bot/simobile.git
cd simobile
npm install
ionic serve
```

## Backend (REST API)

Backend memakai PHP + MySQL yang di-hosting di server kampus.

- Base URL: `https://ubaya.fun/hybrid/160424131/simobile_api`
- Alamat ini diatur di `src/app/services/api.ts` pada variabel `apiUrl`. 
- File PHP berada di folder `/var/www/html/hybrid/160424131/simobile_api/` pada server.
- Database: `hybrid_160424131` (phpMyAdmin: `http://ubaya.fun/phpmyadmin`), user `hybrid_160424131`, password bawaan dari kelas.
- Koneksi database ditulis langsung di tiap file PHP.


## Fitur yang Berhasil Diimplementasikan
- Daftar dan detail produk diambil dari REST API
- Pencarian/filter produk
- Edit produk (tersimpan ke database)
- Hapus produk (tersimpan ke database)
- Tambah produk (tersimpan ke database)
- Preferensi pengguna untuk pilihan tema gelap/terang berhasil di simpan
- Preferensi pengguna untuk isi keranjang yang belum di checkout berhasil di simpan
- Menambahkan produk ke keranjang
- Mengubah jumlah dan menghapus produk dari keranjang
- Checkout (transaksi tersimpan ke database melalui API)
- Riwayat transaksi dan detail transaksi (menampilkan data pelanggan dan daftar item dari nested JSON)
- Dashboard (jumlah produk, total transaksi hari ini, produk terlaris)
- Loading indicator dan pesan error di setiap pemanggilan API
- Menampilkan daftar produk
- Menampilkan detail produk
- Mencari/mengfilter produk
- Edit produk
- Swipe to delete
- Menambahkan produk ke keranjang
- Mengubah jumlah produk di keranjang
- Menghapus produk dari keranjang
- Checkout
- Menampilkan riwayat transaksi
- Menampilkan detail transaksi
- Animasi pada aplikasi
- Mengambil foto produk dengan kamera (Capacitor Camera) saat menambah dan mengedit produk
- Cek izin kamera dan menampilkan pesan jika izin ditolak
- Upload foto produk ke server dan menyimpan URL gambar ke database
- Cache daftar produk di IndexedDB (Dexie) sehingga produk tetap tampil saat offline
- Peringatan saat aplikasi menampilkan data dari cache offline
- Sinkronisasi otomatis dengan API saat koneksi kembali online
- berhasil menampilkan 2 lokasi cabang
- setiap marker menampilkan info cabang (nama,alamat,jam operasional)
- berhasil membuat aplikasi dapat di install
- berhasil menyediakan halaman fallback untuk aplikasi saat keadaan offline 
- 
