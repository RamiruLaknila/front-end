import { Construction } from 'lucide-react'

export default function ComingSoon({ title }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-card border border-dashed border-border bg-white text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-light text-primary">
        <Construction className="h-5 w-5" strokeWidth={2} />
      </div>
      <h1 className="mt-4 text-lg font-semibold text-ink">{title}</h1>
      <p className="mt-1 max-w-sm text-sm text-ink-secondary">
        This section is being built next, following the ImportEase dashboard.
      </p>
    </div>
  )
}
