import { Component, OnInit } from '@angular/core';
import {BookingService} from '../../core/services/booking';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './booking.html'
})
export class BookingComponent implements OnInit {

  currentStep = 1;

  tutors: any[] = [];

  selectedTutor: any = null;

  selectedDate = '';

  constructor(
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {

    this.bookingService
      .getTutors()
      .subscribe((data: any[]) => {

        this.tutors = data;

      });

  }

  selectTutor(tutor: any) {

    this.selectedTutor = tutor;

    this.currentStep = 2;

  }

  confirmDate() {

    this.currentStep = 3;

  }

}
