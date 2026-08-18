import { PackageCheck, FileWarning, Gavel, TrendingUp } from 'lucide-react'

const activity = [
  {
    icon: PackageCheck,
    tone: 'text-status-delivered-text bg-status-delivered-bg',
    text: 'Shipment IMP-20481 has arrived at Colombo Port.',
    time: '12 min ago',
  },
  {
    icon: FileWarning,
    tone: 'text-status-action-text bg-status-action-bg',
    text: 'Your customs documentation requires attention.',
    time: '1 hr ago',
  },
  {
    icon: Gavel,
    tone: 'text-primary bg-primary-light',
    text: 'Agent ABC submitted a new bid for IMP-20438.',
    time: '3 hrs ago',
  },
  {
    icon: TrendingUp,
    tone: 'text-status-docs-text bg-status-docs-bg',
    text: 'Tariff information for HS 8471.30 was updated.',
    time: 'Yesterday',
  },
]

export default function RecentActivity() {
  return (
    <div className="rounded-card border border-border bg-white shadow-subtle">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold text-ink">Recent Activity</h2>
      </div>
      <ul className="px-5 py-2">
        {activity.map((item, i) => {
          const Icon = item.icon
          return (
            <li key={i} className="flex gap-3 border-b border-border py-3.5 last:border-b-0">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}>
                <Icon className="h-4 w-4" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm leading-snug text-ink">{item.text}</p>
                <p className="mt-0.5 text-xs text-ink-secondary">{item.time}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
