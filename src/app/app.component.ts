import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    // No. 4: terapkan tema terakhir yang dipilih (disimpan di local storage)
    const tema = localStorage.getItem('app_tema') ?? 'light';
    document.documentElement.classList.toggle('ion-palette-dark', tema === 'dark');

    // pwa-elements (UI kamera di browser) sekarang dimuat lewat <script> di index.html,
    // bukan defineCustomElements(window), karena bentrok dengan Ionic 9 saat di-bundle Vite
  }
}