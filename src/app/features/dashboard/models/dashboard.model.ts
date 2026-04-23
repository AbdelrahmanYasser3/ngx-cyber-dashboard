export interface StatInfo {
  label: string;
  value: string | number;
  delta: string;
}

export interface AlertRow {
  title: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  timestamp: string;
}

export interface ActivityRow {
  user: string;
  action: string;
  timestamp: string;
}
