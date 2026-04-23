import { Injectable, signal } from '@angular/core';

const THEME_KEY = 'theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly isDark = signal(true);

  initializeTheme(): void {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = savedTheme ? savedTheme === 'dark' : prefersDark;

    this.applyTheme(shouldUseDark);
  }

  toggleTheme(): void {
    this.applyTheme(!this.isDark());
  }

  private applyTheme(isDark: boolean): void {
    this.isDark.set(isDark);
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  }
}
