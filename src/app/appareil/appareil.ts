import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil.service';
import { AppareilModel } from '../models/appareil.model';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.css'
})
export class Appareil {
  appareils: AppareilModel[] = [];

  constructor(private appareilService: AppareilService) { }

  ngOnInit() {
    this.appareils = this.appareilService.appareilsList;
  }

  onSwitch(index: number) {
    const appareil = this.appareils[index];
    if (appareil.status === 'Allumé') {
      this.appareilService.switchOffOne(index);
    } else {
      this.appareilService.switchOnOne(index);
    }
  }

  onSwitchAllOn() {
    this.appareilService.switchOnAll();
    this.appareils = this.appareilService.appareilsList;
  }

  onSwitchAllOff() {
    this.appareilService.switchOffAll();
    this.appareils = this.appareilService.appareilsList;
  }

}
