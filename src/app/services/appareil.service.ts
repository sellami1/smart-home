import { Injectable } from '@angular/core';
import { AppareilModel } from '../models/appareil.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {

  apiUrl = "http://192.168.33.146:3001/api/appareils";

  // initial static list (kept for fallback / initial state)
  private initialAppareils: AppareilModel[] = [
    { name: "Machine à laver", status: "Éteint" },
    { name: "TV", status: "Allumé" },
    { name: "Climatiseur", status: "Éteint" },
    { name: "PC", status: "Allumé" },
    { name: "Micro onde", status: "Éteint" },
    { name: "Four", status: "Allumé" },
    { name: "Aspirateur", status: "Éteint" }
  ];

  // BehaviorSubject holds the canonical list and emits updates to consumers
  private appareilsSubject = new BehaviorSubject<AppareilModel[]>([...this.initialAppareils]);

  // public observable for components to subscribe (or use async pipe)
  readonly appareils$ = this.appareilsSubject.asObservable();

  constructor(private http: HttpClient) { }

  // Compatibility getter that returns a copy of the current list snapshot
  get appareilsList(): AppareilModel[] {
    return [...this.appareilsSubject.getValue()];
  }

  // Fetch appareils from server, update the subject and return the HTTP observable
  // If the HTTP call fails, we log and return the current list as a safe fallback.
  getAppareils(): Observable<AppareilModel[]> {
    return this.http.get<AppareilModel[]>(this.apiUrl).pipe(
      tap((list: AppareilModel[]) => this.appareilsSubject.next(list)),
      catchError(err => {
        console.error('Failed to load appareils from API:', err);
        // return current value so callers still receive a value (component can handle empty list if needed)
        return of(this.appareilsSubject.getValue());
      })
    );
  }

  // Replace the list (useful after loading from server or for tests)
  setAppareils(list: AppareilModel[]): void {
    this.appareilsSubject.next([...list]);
  }

  // Toggle a single device by index (delegated from the component)
  toggleOne(index: number): void {
    const list = this.appareilsSubject.getValue().slice();
    if (index < 0 || index >= list.length) { return; }
    const device = list[index];
    list[index] = { ...device, status: device.status === 'Allumé' ? 'Éteint' : 'Allumé' };
    this.appareilsSubject.next(list);
  }

  switchOnOne(index: number): void {
    const list = this.appareilsSubject.getValue().map((a, i) => i === index ? { ...a, status: 'Allumé' } : a);
    this.appareilsSubject.next(list);
  }

  switchOffOne(index: number): void {
    const list = this.appareilsSubject.getValue().map((a, i) => i === index ? { ...a, status: 'Éteint' } : a);
    this.appareilsSubject.next(list);
  }

  switchOnAll(): void {
    const list = this.appareilsSubject.getValue().map(a => ({ ...a, status: 'Allumé' }));
    this.appareilsSubject.next(list);
  }

  // NOTE: confirmation (confirm()) belongs to the UI layer (component). The service only performs the action.
  switchOffAll(): void {
    const list = this.appareilsSubject.getValue().map(a => ({ ...a, status: 'Éteint' }));
    this.appareilsSubject.next(list);
  }

  // Optional: persist the full list to the server. Implementation depends on your API.
  // This method is NOT called automatically by the other mutators so you can control when to persist.
  saveToServer(list: AppareilModel[] = this.appareilsSubject.getValue()): Observable<any> {
    // If your backend accepts a PUT of the full list to the same endpoint:
    return this.http.put(this.apiUrl, list).pipe(
      catchError(err => {
        console.error('Failed to save appareils to API:', err);
        return of(null);
      })
    );
  }

}
