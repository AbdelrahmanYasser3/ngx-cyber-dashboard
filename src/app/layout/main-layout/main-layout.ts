
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { NavbarComponent } from '../components/navbar/navbar';
import { FooterComponent } from '../components/footer/footer';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [RouterOutlet, SidebarComponent, NavbarComponent, FooterComponent],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayoutComponent {
  readonly sidebarCollapsed = signal(false);
  readonly sidebarOpen = signal(false);

  onToggleSidebar(): void {
    this.sidebarCollapsed.set(!this.sidebarCollapsed());
  }

  onMobileMenuToggle(): void {
    this.sidebarOpen.set(!this.sidebarOpen());
  }
}
