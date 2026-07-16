import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard{

  studentName = 'Cristian Gómez';

  nextTutorial = {
    tutor: 'Juan Pérez',
    subject: 'Arquitectura Front-End',
    date: '20/07/2026',
    hour: '4:00 PM'
  };

}
``
