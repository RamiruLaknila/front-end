import QuickActions from '../components/dashboard/QuickActions.jsx'
import StatCards from '../components/dashboard/StatCards.jsx'
import ActiveImportsTable from '../components/dashboard/ActiveImportsTable.jsx'
import RecentActivity from '../components/dashboard/RecentActivity.jsx'
import WorkflowStrip from '../components/dashboard/WorkflowStrip.jsx'

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Good morning, Nova Traders</h1>
        <p className="mt-1 text-sm text-ink-secondary">Here's what's happening with your imports.</p>
      </div>

      <QuickActions />

      <StatCards />

      <WorkflowStrip />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActiveImportsTable />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
