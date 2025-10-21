import { Component, signal } from '@angular/core';
import { AppareilService } from './services/appareil.service';
import { AppareilModel } from './models/appareil.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  
  protected readonly title = signal('smart-home');
 
  isDisabled = true;
  appareilList: AppareilModel[] = [];

  constructor(private appareilService: AppareilService) { }

  ngOnInit() {
    this.appareilList = this.appareilService.appareilsList;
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
