import { Component } from '@angular/core';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false
})
export class PengaturanPage {
  isDark: boolean = false;

  constructor() {}

  ngOnInit() {
    this.isDark = localStorage.getItem('app_tema') === 'dark';
  }

  //ini untuk ganti tema & simpan ke local storage (Week 10 slide 6)
  ubahTema(event: any) {
    this.isDark = event.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', this.isDark);
    localStorage.setItem('app_tema', this.isDark ? 'dark' : 'light');
  }
}