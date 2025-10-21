import { Injectable } from '@angular/core';
import { AppareilModel } from '../models/appareil.model';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {

  // Liste statique des appareils
  private appareils: AppareilModel[] = [
    { name: "Machine à laver", status: "Éteint" },
    { name: "TV", status: "Allumé" },
    { name: "Climatiseur", status: "Éteint" },
    { name: "PC", status: "Allumé" },
    { name: "Micro onde", status: "Éteint" },
    { name: "Four", status: "Allumé" },
    { name: "Aspirateur", status: "Éteint" }
  ];

  // Getter pour accéder à la liste des appareils
  get appareilsList(): AppareilModel[] {
    return [...this.appareils]; // Retourne une copie pour éviter la modification directe
  }

  // Allumer un appareil spécifique via son index
  switchOnOne(index: number) {
    if (index >= 0 && index < this.appareils.length) {
      this.appareils[index].status = 'Allumé';
    }
  }

  // Éteindre un appareil spécifique via son index
  switchOffOne(index: number) {
    if (index >= 0 && index < this.appareils.length) {
      this.appareils[index].status = 'Éteint';
    }
  }

  // Allumer tous les appareils
  switchOnAll() {
    for (let appareil of this.appareils) {
      appareil.status = 'Allumé';
    }
  }

  // Éteindre tous les appareils avec confirmation
  switchOffAll() {
    if (confirm("Etes-vous sûr de vouloir éteindre tous vos appareils ?")) {
      for (let appareil of this.appareils) {
        appareil.status = 'Éteint';
      }
    }
  }

}
