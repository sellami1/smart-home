import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil.service';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.css'
})
export class Appareil {
  @Input() appareilName: string = "";
  @Input() appareilStatus: string = "";
  @Input() index: number = 0;

  constructor(private appareilService: AppareilService) {}

  getStatus() {
    return this.appareilStatus;
  }

  onSwitch() {
    if (this.appareilStatus === 'Allumé') {
      this.appareilService.switchOffOne(this.index);
    } else {
      this.appareilService.switchOnOne(this.index);
    }
  }

}
