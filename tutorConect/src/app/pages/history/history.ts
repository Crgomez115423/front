import { Component, OnInit } from '@angular/core';
import {BookingService} from '../../core/services/booking';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [],
  templateUrl: './history.html'
})
export class HistoryComponent implements OnInit {

  reservations: any[] = [];

  constructor(
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {

    this.bookingService
      .reservations$
      .subscribe((data: any[]) => {

        this.reservations = data;

      });

  }

}
