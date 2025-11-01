import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil.service';
import { AppareilModel } from '../models/appareil.model';
import { catchError, Observable, of, tap } from 'rxjs';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.css'
})
export class Appareil {
  // appareils: AppareilModel[] = [];
  appareils$!: Observable<AppareilModel[]>;
  isLoading: boolean = true;

  constructor(private appareilService: AppareilService) { }

  ngOnInit() {
    // show loading while waiting for the first emission
    this.isLoading = true;

    // use the service observable and handle errors here
    this.appareils$ = this.appareilService.getAppareils().pipe(
      tap(() => {
        // first emission => stop spinner
        this.isLoading = false;
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération des appareils :', error);
        // ensure loading flag is turned off on error and return a safe fallback
        this.isLoading = false;
        return of([] as AppareilModel[]);
      })
    );
  }

  onSwitch(index: number): void {
    // delegate to the service — the service updates the BehaviorSubject
    this.appareilService.toggleOne(index);
  }

  onSwitchAllOn(): void {
    this.appareilService.switchOnAll();
  }

  onSwitchAllOff(): void {
    this.appareilService.switchOffAll();
  }

}
