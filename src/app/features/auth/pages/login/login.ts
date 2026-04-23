import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../../../shared/components/button/button';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink, ButtonComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  username = '';
  password = '';
  showError = false;
  isLoading = false;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  onLogin(): void {
    if (!this.username || !this.password) return;
    
    this.isLoading = true;
    this.showError = false;
    
    this.auth.login(this.username, this.password).subscribe({
      next: (success) => {
        this.isLoading = false;
        if (success) {
          void this.router.navigate(['/dashboard']);
        } else {
          this.showError = true;
        }
      },
      error: () => {
        this.isLoading = false;
        this.showError = true;
      }
    });
  }
}
