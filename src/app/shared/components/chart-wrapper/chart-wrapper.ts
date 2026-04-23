import { Component, Input } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-chart-wrapper',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './chart-wrapper.html',
})
export class ChartWrapperComponent {
  @Input({ required: true }) type!: ChartType;
  @Input({ required: true }) data!: ChartConfiguration['data'];
  @Input({ required: true }) options!: ChartConfiguration['options'];
}
