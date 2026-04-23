import { Injectable, signal } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';

export interface User {
  username: string;
  role: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenKey = 'token';
  private readonly userKey = 'user';
  
  readonly currentUser = signal<User | null>(this.loadUser());

  login(username: string, password: string): Observable<boolean> {
    const isValid = username === 'admin' && password === '1234';
    
    return of(isValid).pipe(
      delay(800), // Simulate network latency
      tap(success => {
        if (success) {
          const user: User = { username, role: 'Administrator' };
          localStorage.setItem(this.tokenKey, 'fake-jwt-token');
          localStorage.setItem(this.userKey, JSON.stringify(user));
          this.currentUser.set(user);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUser.set(null);
  }

  isLoggedIn(): boolean {
    return Boolean(localStorage.getItem(this.tokenKey));
  }
  
  private loadUser(): User | null {
    const data = localStorage.getItem(this.userKey);
    return data ? JSON.parse(data) : null;
  }
}
