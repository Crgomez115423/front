import { Routes } from '@angular/router';
import {Dashboard} from './pages/dashboard/dashboard';
import {BookingComponent} from './pages/booking/booking';
import {HistoryComponent} from './pages/history/history';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },

  {
    path: 'booking',
    component: BookingComponent
  },

  {
    path: 'history',
    component: HistoryComponent
  }


];
