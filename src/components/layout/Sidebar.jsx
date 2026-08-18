import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ScanSearch,
  Calculator,
  Ship,
  Users,
  FileStack,
  Settings,
  Boxes,
  X,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/hs-search', label: 'HS Code Search', icon: ScanSearch },
  { to: '/tariff', label: 'Tariff & Tax', icon: Calculator },
  { to: '/shipments', label: 'Shipments', icon: Ship },
  { to: '/clearing-agents', label: 'Clearing Agents', icon: Users },
  { to: '/documents', label: 'Documents', icon: FileStack },
]

function NavList({ onNavigate }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            [
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary-light text-primary'
                : 'text-ink-secondary hover:bg-slate-100 hover:text-ink',
            ].join(' ')
          }
        >
          <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
          <span>{label}</span>
        </NavLink>
      ))}

      <div className="my-3 border-t border-border" />

      <NavLink
        to="/settings"
        onClick={onNavigate}
        className={({ isActive }) =>
          [
            'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
            isActive
              ? 'bg-primary-light text-primary'
              : 'text-ink-secondary hover:bg-slate-100 hover:text-ink',
          ].join(' ')
        }
      >
        <Settings className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
        <span>Settings</span>
      </NavLink>
    </nav>
  )
}

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Desktop / tablet sidebar */}
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-border bg-white md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-border px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Boxes className="h-[18px] w-[18px] text-white" strokeWidth={2.25} />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-ink">ImportEase</span>
        </div>
        <div className="flex flex-1 flex-col py-4">
          <NavList />
        </div>
        <div className="border-t border-border px-5 py-4">
          <p className="text-xs text-ink-secondary">v0.1 · Dashboard preview</p>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="absolute left-0 top-0 flex h-full w-[264px] flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Boxes className="h-[18px] w-[18px] text-white" strokeWidth={2.25} />
                </div>
                <span className="text-[15px] font-semibold tracking-tight text-ink">
                  ImportEase
                </span>
              </div>
              <button
                onClick={onCloseMobile}
                className="rounded-md p-1.5 text-ink-secondary hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-1 flex-col py-4">
              <NavList onNavigate={onCloseMobile} />
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
