import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './sidebar.html'
})
export class SidebarComponent {

  constructor(
    private router: Router
  ) {}

  goToDashboard() {
    this.router.navigate(['/']);
  }

  goToBooking() {
    this.router.navigate(['/booking']);
  }

  goToHistory() {
    this.router.navigate(['/history']);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

}
