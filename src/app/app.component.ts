import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    const tema = localStorage.getItem('app_tema') ?? 'light';
    document.documentElement.classList.toggle('ion-palette-dark', tema === 'dark');
  }
}