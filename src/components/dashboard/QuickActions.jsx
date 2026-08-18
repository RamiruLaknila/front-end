import { Link } from 'react-router-dom'
import { ScanSearch, Calculator, Ship, Users, ArrowRight } from 'lucide-react'

const actions = [
  {
    to: '/hs-search',
    icon: ScanSearch,
    title: 'HS Code Search',
    description: 'Find the code for a product',
  },
  {
    to: '/tariff',
    icon: Calculator,
    title: 'Tariff & Tax',
    description: 'Check duty and cost estimates',
  },
  {
    to: '/shipments',
    icon: Ship,
    title: 'Track Shipment',
    description: 'View live shipment status',
  },
  {
    to: '/clearing-agents',
    icon: Users,
    title: 'Find Clearing Agent',
    description: 'Compare agents and offers',
  },
]

export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {actions.map(({ to, icon: Icon, title, description }) => (
        <Link
          key={to}
          to={to}
          className="group flex flex-col gap-3 rounded-card border border-border bg-white p-4 shadow-subtle transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-light text-primary">
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
            </div>
            <ArrowRight className="h-4 w-4 -translate-x-1 text-ink-secondary opacity-0 transition-all group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">{title}</p>
            <p className="mt-0.5 text-xs text-ink-secondary">{description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
