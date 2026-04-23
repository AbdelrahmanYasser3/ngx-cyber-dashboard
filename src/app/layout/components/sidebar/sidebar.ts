import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faChartLine,
  faFileShield,
  faGear,
  faShieldAlt,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [FontAwesomeModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() open = false;
  faShield = faShieldAlt;
  faDashboard = faChartLine;
  faThreat = faTriangleExclamation;
  faReports = faFileShield;
  faSettings = faGear;

  readonly navItems = [
    { label: 'Dashboard', icon: this.faDashboard, link: '/dashboard' },
    { label: 'Threats', icon: this.faThreat, link: '/dashboard/threats' },
    { label: 'Reports', icon: this.faReports, link: '/dashboard/reports' },
    { label: 'Settings', icon: this.faSettings, link: '/dashboard/settings' },
  ];
}