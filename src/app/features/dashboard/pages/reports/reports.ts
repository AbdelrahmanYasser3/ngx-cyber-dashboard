import { Component } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card';

@Component({
  standalone: true,
  selector: 'app-reports',
  imports: [CardComponent],
  template: `
    <app-card title="Reports">
      <p class="text-sm text-slate-300">Compliance and incident reports placeholder.</p>
    </app-card>
  `,
})
export class ReportsComponent {}
