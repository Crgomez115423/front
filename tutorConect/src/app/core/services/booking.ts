import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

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
