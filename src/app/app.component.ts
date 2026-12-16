
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
  NgZone
} from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
<<<<<<< HEAD
export class AppComponent {
  constructor() {
    // No. 4: terapkan tema terakhir yang dipilih (disimpan di local storage)
    const tema = localStorage.getItem('app_tema') ?? 'light';
    document.documentElement.classList.toggle('ion-palette-dark', tema === 'dark');

    // pwa-elements (UI kamera di browser) sekarang dimuat lewat <script> di index.html,
    // bukan defineCustomElements(window), karena bentrok dengan Ionic 9 saat di-bundle Vite
=======
export class AppComponent implements OnInit, OnDestroy {

  isOnline: boolean = navigator.onLine;

  constructor(
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {
    // Mempertahankan pengaturan tema dari GitHub
    const tema = localStorage.getItem('app_tema') ?? 'light';
    document.documentElement.classList.toggle(
      'ion-palette-dark',
      tema === 'dark'
    );
>>>>>>> 4efd554 (Implement PWA and Leaflet branch map)
  }

  // Ketika internet kembali terhubung
  private onlineHandler = () => {
    this.ngZone.run(() => {
      this.isOnline = true;
      this.cdr.detectChanges();
      console.log('Koneksi kembali online');
    });
  };

  // Ketika internet terputus
  private offlineHandler = () => {
    this.ngZone.run(() => {
      this.isOnline = false;
      this.cdr.detectChanges();
      console.log('Koneksi terputus / offline');
    });
  };

  ngOnInit() {
    this.isOnline = navigator.onLine;

    window.addEventListener('online', this.onlineHandler);
    window.addEventListener('offline', this.offlineHandler);
  }

  ngOnDestroy() {
    window.removeEventListener('online', this.onlineHandler);
    window.removeEventListener('offline', this.offlineHandler);
  }
}
