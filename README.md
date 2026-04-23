# Angular SaaS Admin Dashboard Starter

Production-ready Angular standalone starter kit for cybersecurity-focused SaaS admin dashboards.

## Tech Stack

- Angular 21+ (Standalone Components only, no NgModules)
- Tailwind CSS (dark mode with class strategy)
- Chart.js + ng2-charts
- FontAwesome SVG icons
- TypeScript strict mode

## Features

- Clean architecture with `core`, `shared`, `features`, and `layout`
- Lazy-loaded route-based feature chunks
- Fake JWT login flow with localStorage persistence
- Functional auth guard with redirect to `/auth/login`
- Responsive main layout with collapsible sidebar
- Premium dark cyber UI (`slate-900` base, neon blue accents, glass cards)
- Dashboard analytics:
  - 4 stat cards
  - line, bar, and doughnut charts
  - recent alerts list
  - network traffic placeholder
  - user activity table
- Dark mode toggle persisted in localStorage

## Folder Structure

```text
src/app/
  core/
    guards/
    services/
  shared/
    components/
  features/
    auth/
    dashboard/
  layout/
```

## Setup

```bash
npm install
ng serve
```

Open `http://localhost:4200`.

## Demo Login

- Username: `admin`
- Password: `1234`
