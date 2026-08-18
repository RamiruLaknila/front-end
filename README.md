# ImportEase

Import management workspace for SMEs — search HS codes, check tariffs, track shipments, and compare clearing agents in one place.

This repository currently contains the **logged-in Dashboard**, built as the first screen of the product per the design brief. Other sections (HS Code Search, Tariff & Tax, Shipments, Clearing Agents, Documents, Settings) are routed but not yet built, so the sidebar navigation works end-to-end without 404s.

## Stack

- React 18 + Vite
- Tailwind CSS
- lucide-react icons
- react-router-dom

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    layout/       # AppShell, Sidebar, Topbar
    dashboard/     # QuickActions, StatCards, ActiveImportsTable, RecentActivity, WorkflowStrip
    ui/            # Shared small components (StatusBadge)
  pages/
    Dashboard.jsx
    ComingSoon.jsx  # placeholder for not-yet-built sections
  App.jsx           # routes
  main.jsx          # entry point
```

## Design tokens

Colors, spacing, and radii are defined in `tailwind.config.js` under the `primary`, `surface`, `ink`, `border`, and `status` keys, matching the ImportEase brand palette.
