import { MoreHorizontal } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge.jsx'

const imports = [
  {
    id: 'IMP-20481',
    product: 'Computer Equipment',
    status: 'Customs Clearance',
    location: 'Colombo Port',
    progress: 72,
    eta: 'Aug 21',
  },
  {
    id: 'IMP-20465',
    product: 'Solar Equipment',
    status: 'In Transit',
    location: 'Indian Ocean',
    progress: 45,
    eta: 'Aug 27',
  },
  {
    id: 'IMP-20452',
    product: 'Textile Products',
    status: 'Documentation',
    location: 'Shanghai',
    progress: 30,
    eta: 'Sep 03',
  },
  {
    id: 'IMP-20438',
    product: 'Kitchen Appliances',
    status: 'Action Required',
    location: 'Colombo Port',
    progress: 58,
    eta: 'Aug 19',
  },
  {
    id: 'IMP-20421',
    product: 'Auto Spare Parts',
    status: 'Delivered',
    location: 'Colombo Warehouse',
    progress: 100,
    eta: 'Aug 12',
  },
]

function ProgressBar({ value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs tabular-nums text-ink-secondary">{value}%</span>
    </div>
  )
}

export default function ActiveImportsTable() {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-white shadow-subtle">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-ink">Active Imports</h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {imports.length} imports currently in progress
          </p>
        </div>
        <button className="text-sm font-medium text-primary hover:underline">View all</button>
      </div>

      {/* Table on md+ screens */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wide text-ink-secondary">
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Location</th>
              <th className="px-5 py-3 font-medium">Progress</th>
              <th className="px-5 py-3 font-medium">ETA</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {imports.map((row) => (
              <tr
                key={row.id}
                className="border-b border-border last:border-b-0 hover:bg-surface"
              >
                <td className="px-5 py-3.5">
                  <p className="font-medium text-ink">{row.product}</p>
                  <p className="text-xs text-ink-secondary">{row.id}</p>
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
                <td className="px-5 py-3.5 text-ink-secondary">{row.location}</td>
                <td className="px-5 py-3.5">
                  <ProgressBar value={row.progress} />
                </td>
                <td className="px-5 py-3.5 text-ink-secondary">{row.eta}</td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    className="rounded-md p-1.5 text-ink-secondary hover:bg-slate-100"
                    aria-label="More actions"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stacked cards on mobile */}
      <div className="divide-y divide-border md:hidden">
        {imports.map((row) => (
          <div key={row.id} className="px-5 py-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-ink">{row.product}</p>
                <p className="text-xs text-ink-secondary">
                  {row.id} · {row.location}
                </p>
              </div>
              <StatusBadge status={row.status} />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <ProgressBar value={row.progress} />
              <span className="text-xs text-ink-secondary">ETA {row.eta}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
