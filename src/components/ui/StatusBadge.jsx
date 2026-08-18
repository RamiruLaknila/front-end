const STATUS_STYLES = {
  'In Transit': 'bg-status-transit-bg text-status-transit-text',
  'Customs Clearance': 'bg-status-clearance-bg text-status-clearance-text',
  Documentation: 'bg-status-docs-bg text-status-docs-text',
  Delivered: 'bg-status-delivered-bg text-status-delivered-text',
  Pending: 'bg-status-pending-bg text-status-pending-text',
  'Action Required': 'bg-status-action-bg text-status-action-text',
}

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] ?? 'bg-slate-100 text-slate-600'
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${style}`}
    >
      {status}
    </span>
  )
}
