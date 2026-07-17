import { Routes } from '@angular/router';
import {Dashboard} from './pages/dashboard/dashboard';
import {BookingComponent} from './pages/booking/booking';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },

  {
    path: 'booking',
    component: BookingComponent
  }

];
