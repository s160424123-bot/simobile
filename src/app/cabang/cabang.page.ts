
import { Component, OnDestroy } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-cabang',
  templateUrl: './cabang.page.html',
  styleUrls: ['./cabang.page.scss'],
  standalone: false
})
export class CabangPage implements OnDestroy {

  private map: L.Map | undefined;

  ionViewDidEnter() {

    // Jika peta sudah pernah dibuat, cukup perbarui ukuran
    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    // Membuat peta
    this.map = L.map('map');

    // Menampilkan peta OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    // IKON PENANDA LOKASI CABANG

    const locationIcon = L.divIcon({
      className: 'custom-location-marker',

      html: `
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="48"
          viewBox="0 0 40 48">

          <path
            d="M20 1 C9.5 1 1 9.5 1 20
            C1 31 20 47 20 47
            C20 47 39 31 39 20
            C39 9.5 30.5 1 20 1 Z"
            fill="#e53935"
            stroke="#ffffff"
            stroke-width="2"
          />

          <circle
            cx="20"
            cy="19"
            r="6"
            fill="#ffffff"
          />

        </svg>
      `,

      iconSize: [40, 48],
      iconAnchor: [20, 48],
      popupAnchor: [0, -44]
    });


    // CABANG 1: UBAYA TENGGILIS

    const tenggilis: L.LatLngExpression = [
      -7.31972,
      112.76806
    ];

    const markerTenggilis = L.marker(tenggilis, {
      icon: locationIcon,
      title: 'SIMOBILE UBAYA Tenggilis',
      alt: 'Lokasi UBAYA Tenggilis',
      zIndexOffset: 1000
    });

    markerTenggilis
      .addTo(this.map)
      .bindPopup(`
        <b>SIMOBILE UBAYA Tenggilis</b><br><br>

        <b>Alamat:</b><br>
        Jl. Raya Kalirungkut,
        Kali Rungkut, Kec. Rungkut,
        Surabaya, Jawa Timur 60293<br><br>

        <b>Jam Operasional:</b><br>
        Senin-Jumat, 08.00-16.30 WIB
      `);


    // CABANG 2: UBAYA WEST
    
    const west: L.LatLngExpression = [
      -7.28996,
      112.67717
    ];

    const markerWest = L.marker(west, {
      icon: locationIcon,
      title: 'SIMOBILE UBAYA West',
      alt: 'Lokasi UBAYA West',
      zIndexOffset: 1000
    });

    markerWest
      .addTo(this.map)
      .bindPopup(`
        <b>SIMOBILE UBAYA West</b><br><br>

        <b>Alamat:</b><br>
        Spazio Tower Lantai 9,
        Jl. Mayjend Jonosewojo No. Kav. 3,
        Surabaya, Jawa Timur 60227<br><br>

        <b>Jam Operasional:</b><br>
        Senin-Jumat, 08.00-16.30 WIB
      `);


    // MENAMPILKAN KEDUA LOKASI
    const bounds = L.latLngBounds([
      tenggilis,
      west
    ]);

    this.map.fitBounds(bounds, {
      padding: [40, 40],
      maxZoom: 15
    });

    console.log('Kedua marker cabang berhasil ditambahkan');

  }

  // MENGHAPUS PETA SAAT HALAMAN DITUTUP
  ngOnDestroy() {

    if (this.map) {
      this.map.remove();
      this.map = undefined;
    }

  }

}
