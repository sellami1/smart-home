import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.css'
})
export class Appareil {
  @Input() appareilName: string = "";
  @Input() appareilStatus: string = "";

  getStatus() {
    return this.appareilStatus;
  }

}
