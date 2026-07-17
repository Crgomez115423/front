import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {



  private reservationsSubject =
    new BehaviorSubject<any[]>([]);

  reservations$ =
    this.reservationsSubject.asObservable();

  constructor() {

    const stored =
      localStorage.getItem('reservations');

    if (stored) {
      this.reservationsSubject.next(
        JSON.parse(stored)
      );
    }

  }

  saveReservation(reservation: any) {

    const current =
      this.reservationsSubject.value;

    const updated = [
      ...current,
      reservation
    ];

    this.reservationsSubject.next(
      updated
    );

    localStorage.setItem(
      'reservations',
      JSON.stringify(updated)
    );

  }






    getTutors(): Observable<any[]> {

    return of([
      {
        id: 1,
        name: 'John Rondón Suárez',
        specialty: 'Arquitectura Front-End'
      },
      {
        id: 2,
        name: 'María Gómez',
        specialty: 'Angular'
      },
      {
        id: 3,
        name: 'Carlos Ruiz',
        specialty: 'JavaScript'
      }
    ]);

  }

}
