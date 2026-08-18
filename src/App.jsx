import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ComingSoon from './pages/ComingSoon.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          {/* Built after the dashboard, per the ImportEase build plan.
              Routes are wired now so sidebar links never 404. */}
          <Route path="hs-search" element={<ComingSoon title="HS Code Search" />} />
          <Route path="tariff" element={<ComingSoon title="Tariff & Tax" />} />
          <Route path="shipments" element={<ComingSoon title="Shipments" />} />
          <Route path="clearing-agents" element={<ComingSoon title="Clearing Agents" />} />
          <Route path="documents" element={<ComingSoon title="Documents" />} />
          <Route path="settings" element={<ComingSoon title="Settings" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
