import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { ThemeService } from '../../../core/services/theme';
import {
  faBars,
  faBell,
  faMagnifyingGlass,
  faMoon,
  faRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [FontAwesomeModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() toggleMobileMenu = new EventEmitter<void>();

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    readonly themeService: ThemeService,
  ) {}

  get currentUser() {
    return this.auth.currentUser;
  }

  get userInitials(): string {
    const user = this.currentUser();
    if (!user || !user.username) return 'U';
    return user.username.substring(0, 2).toUpperCase();
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/auth/login']);
  }

  faBars = faBars;
  faBell = faBell;
  faSearch = faMagnifyingGlass;
  faMoon = faMoon;
  faLogout = faRightFromBracket;
}
