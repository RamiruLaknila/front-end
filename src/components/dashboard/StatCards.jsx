import { Boxes, AlertCircle, Ship, Users } from 'lucide-react'

const stats = [
  { label: 'Active Imports', value: 8, icon: Boxes, tone: 'text-primary', tint: 'bg-primary-light' },
  {
    label: 'Pending Actions',
    value: 3,
    icon: AlertCircle,
    tone: 'text-status-action-text',
    tint: 'bg-status-action-bg',
  },
  { label: 'Shipments', value: 12, icon: Ship, tone: 'text-status-docs-text', tint: 'bg-status-docs-bg' },
  {
    label: 'Clearing Agents',
    value: 5,
    icon: Users,
    tone: 'text-status-delivered-text',
    tint: 'bg-status-delivered-bg',
  },
]

export default function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, tone, tint }) => (
        <div
          key={label}
          className="flex items-center gap-3.5 rounded-card border border-border bg-white p-4 shadow-subtle"
        >
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tint} ${tone}`}>
            <Icon className="h-5 w-5" strokeWidth={2} />
          </div>
          <div>
            <p className="text-2xl font-semibold leading-none text-ink">{value}</p>
            <p className="mt-1 text-xs text-ink-secondary">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
