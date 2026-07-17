import {Component, OnInit} from '@angular/core';
import {DashboardService} from '../../core/services/dashboard';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import {Router} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  studentName = '';

  nextTutorial: any = {};

  activeTutorials = 0;

  tutorialHistory = 0;

  pendingRequests = 0;

  availableTutors = 0;

  notifications: any[] = [];


  constructor(
    private dashboardService: DashboardService,
    private router: Router
  ) {
  }

  ngOnInit(): void {

    this.dashboardService
      .getDashboardData()
      .subscribe(data => {

        this.studentName = data.studentName;

        this.nextTutorial = data.nextTutorial;

        this.activeTutorials = data.activeTutorials;

        this.tutorialHistory = data.tutorialHistory;


        this.nextTutorial = data.nextTutorial;

        this.activeTutorials = data.stats.activeTutorials;

        this.tutorialHistory = data.stats.tutorialHistory;

        this.pendingRequests =
          data.stats.pendingRequests;

        this.availableTutors =
          data.stats.availableTutors;

        this.notifications =
          data.notifications;

      });


  }

  goToBooking() {

    this.router.navigate(['/booking']);

  }

  goToHistory() {
    this.router.navigate(['/history']);
  }
}

