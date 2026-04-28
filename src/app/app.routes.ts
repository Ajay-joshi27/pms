import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/customer/dashboard/dashboard';
import { CreateBooking } from './features/booking/create-booking/create-booking';
import { Track } from './features/tracking/track/track';
import { History } from './features/history/history/history';
import { Payment } from './features/payment/payment/payment';
import { OfficerDashboard } from './features/officer/officer-dashboard/officer-dashboard';

import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'register', component: Register },

  { path: 'customer-home', component: Dashboard, canActivate: [authGuard] },
  { path: 'booking', component: CreateBooking, canActivate: [authGuard] },
  { path: 'tracking', component: Track, canActivate: [authGuard] },
  { path: 'history', component: History, canActivate: [authGuard] },
  { path: 'payment', component: Payment, canActivate: [authGuard] },

  { path: 'officer-home', component: OfficerDashboard, canActivate: [authGuard] }
];