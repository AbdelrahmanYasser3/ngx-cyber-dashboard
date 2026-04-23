import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list-table',
  standalone: true,
  templateUrl: './list-table.html',
})
export class ListTableComponent {
  @Input() headers: string[] = [];
  @Input() rows: string[][] = [];
}
