import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('smart-home');

  isDisabled = true;

  appareilList = [
    { name: "Machine à laver", status: "Eteint" },
    { name: "Tv", status: "Allumé" },
    { name: "Climatiseur", status: "Eteint" },
    { name: "PC", status: "Allumé" },
    { name: "Micro onde", status: "Eteint" },
    { name: "Four", status: "Allumé" },
    { name: "Aspirateur", status: "Eteint" },
  ];

  ngOnInit() {
    setTimeout(() => {
      this.isDisabled = false;
    }, 4000);
  }

  onAllumer() {
    console.log('Allumer tout !');
  }
}
