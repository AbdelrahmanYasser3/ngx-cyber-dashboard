import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration } from 'chart.js';
import { CardComponent } from '../../../../shared/components/card/card';
import { ChartWrapperComponent } from '../../../../shared/components/chart-wrapper/chart-wrapper';
import { ListTableComponent } from '../../../../shared/components/list-table/list-table';
import { StatInfo, AlertRow, ActivityRow } from '../../models/dashboard.model';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, CardComponent, ChartWrapperComponent, ListTableComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent {
  readonly stats: StatInfo[] = [
    { label: 'Active Threats', value: '14', delta: '+2%' },
    { label: 'Resolved Cases', value: '412', delta: '+15%' },
    { label: 'Vulnerabilities', value: '8', delta: '-12%' },
    { label: 'System Status', value: '99.98%', delta: 'Optimal' },
  ];

  readonly lineData: ChartConfiguration<'line'>['data'] = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    datasets: [{ 
      data: [12, 19, 15, 25, 22, 30, 28], 
      label: 'Threat Activity', 
      borderColor: '#0284c7', // Neonish blue
      backgroundColor: 'rgba(2, 132, 199, 0.2)',
      borderWidth: 2,
      pointBackgroundColor: '#38bdf8',
      fill: true,
      tension: 0.4 // Smooth curved line
    }],
  };
  
  readonly barData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Network', 'Endpoint', 'Cloud', 'Email'],
    datasets: [
      { data: [45, 30, 20, 50], label: 'Resolved', backgroundColor: '#38bdf8' },
      { data: [12, 8, 5, 15], label: 'Unresolved', backgroundColor: '#94a3b8' }
    ],
  };
  
  readonly doughnutData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Low Risk', 'Medium Risk', 'High Risk'],
    datasets: [{ 
      data: [16, 20, 64], 
      backgroundColor: ['#0ea5e9', '#6366f1', '#ef4444'],
      hoverOffset: 4,
      borderWidth: 0
    }],
  };
  
  readonly chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#cbd5e1' } } },
    scales: {
      x: { ticks: { color: '#94a3b8' }, grid: { color: '#1e293b' } },
      y: { ticks: { color: '#94a3b8' }, grid: { color: '#1e293b' } },
    },
  };

  readonly alerts: AlertRow[] = [
    { title: 'Ransomware Attempt', severity: 'Critical', timestamp: '1m ago' },
    { title: 'Phishing Campaign', severity: 'High', timestamp: '14m ago' },
    { title: 'Brute Force Login', severity: 'Medium', timestamp: '32m ago' },
  ];

  readonly activities: ActivityRow[] = [
    { user: 'J. Doe', action: 'Isolated infected endpoint', timestamp: '3m ago' },
    { user: 'SecOps Bot', action: 'Quarantined phishing email', timestamp: '12m ago' },
    { user: 'Admin', action: 'Updated firewall configuration', timestamp: '1h ago' },
  ];

  get alertRows(): string[][] {
    return this.alerts.map(a => [a.title, a.severity, a.timestamp]);
  }

  get activityRows(): string[][] {
    return this.activities.map(a => [a.user, a.action, a.timestamp]);
  }

  onScan(): void {
    console.log('[System Action] Scan Now triggered! Initiating full network diagnostic scan...');
  }

  onViewDetails(): void {
    console.log('[System Action] View Details clicked! Loading detailed log metrics...');
  }
}
