import { Component, signal } from '@angular/core';
import { AppareilService } from './services/appareil.service';
import { Appareil } from './models/appareil.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  
  protected readonly title = signal('smart-home');
 
  isDisabled = true;
  appareilList: Appareil[] = [];

  constructor(private appareilService: AppareilService) { }

  ngOnInit() {
    this.appareilList = this.appareilService.appareils;
  }

  onAllumer() {
    console.log('Allumer tout !');
  }

  onEteindre() {
    if (confirm("Etes-vous sûr de vouloir éteindre tous vos appareils ?")) {
      this.appareilService.switchOffAll();
    }
  }
}
