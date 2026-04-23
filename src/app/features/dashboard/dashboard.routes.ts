import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';

export const DASHBOARD_ROUTES: Routes = [
  { path: '', component: DashboardComponent },
  {
    path: 'threats',
    loadComponent: () => import('./pages/threats/threats').then((m) => m.ThreatsComponent),
  },
  {
    path: 'reports',
    loadComponent: () => import('./pages/reports/reports').then((m) => m.ReportsComponent),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings').then((m) => m.SettingsComponent),
  },
];
