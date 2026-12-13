import { Component } from '@angular/core';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false
})
export class PengaturanPage {

  // Untuk menyimpan status dark mode
  darkMode = false;

  constructor() {
    const tema = localStorage.getItem('darkMode');

    if (tema != null) {
      this.darkMode = tema == 'true';
    }

    document.body.classList.toggle('dark', this.darkMode);
  }

  // Untuk toggle dark mode
  ubahDarkMode() {
    document.body.classList.toggle('dark', this.darkMode);

    localStorage.setItem('darkMode', this.darkMode.toString());
  }

}