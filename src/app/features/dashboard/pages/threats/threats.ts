import { Component } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card';

@Component({
  standalone: true,
  selector: 'app-threats',
  imports: [CardComponent],
  template: `
    <app-card title="Threats">
      <p class="text-sm text-slate-300">Threat monitoring module placeholder.</p>
    </app-card>
  `,
})
export class ThreatsComponent {}
