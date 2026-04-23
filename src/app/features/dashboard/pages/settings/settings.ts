import { Component } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card';

@Component({
  standalone: true,
  selector: 'app-settings',
  imports: [CardComponent],
  template: `
    <app-card title="Settings">
      <p class="text-sm text-slate-300">Workspace and security policies placeholder.</p>
    </app-card>
  `,
})
export class SettingsComponent {}
