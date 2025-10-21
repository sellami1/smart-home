import { Injectable } from '@angular/core';
import { Appareil } from '../models/appareil.model';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {

  appareils: Appareil[] = [
    { name: "Machine à laver", status: "Eteint" },
    { name: "Tv", status: "Allumé" },
    { name: "Climatiseur", status: "Eteint" },
    { name: "PC", status: "Allumé" },
    { name: "Micro onde", status: "Eteint" },
    { name: "Four", status: "Allumé" },
    { name: "Aspirateur", status: "Eteint" },
  ];

  switchOnAll() {
    for (let appareil of this.appareils) {
      appareil.status = 'Allumé';
    }
  }

  switchOffAll() {
    for (let appareil of this.appareils) {
      appareil.status = 'Eteint';
    }
  }

  switchOnOne(index: number) {
    this.appareils[index].status = 'Allumé'
  }

  switchOffOne(index: number) {
    this.appareils[index].status = 'Eteint'
  }

}
