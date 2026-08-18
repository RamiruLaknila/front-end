const steps = [
  'Product',
  'HS Code',
  'Tariff & Tax',
  'Documents',
  'Shipment',
  'Clearing Agent',
  'Clearance',
  'Completed',
]

// Reflects where IMP-20481, the most advanced active import, currently sits.
const currentStepIndex = 6

export default function WorkflowStrip() {
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-white px-5 py-4 shadow-subtle">
      <div className="flex min-w-max items-center">
        {steps.map((step, i) => {
          const isDone = i < currentStepIndex
          const isCurrent = i === currentStepIndex
          return (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={[
                    'flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold',
                    isDone
                      ? 'bg-primary text-white'
                      : isCurrent
                        ? 'border-2 border-primary bg-white text-primary'
                        : 'border border-border bg-surface text-ink-secondary',
                  ].join(' ')}
                >
                  {isDone ? '✓' : i + 1}
                </div>
                <span
                  className={[
                    'w-[74px] text-center text-[11px] leading-tight',
                    isCurrent ? 'font-medium text-ink' : 'text-ink-secondary',
                  ].join(' ')}
                >
                  {step}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`mx-1.5 h-px w-8 ${isDone ? 'bg-primary' : 'bg-border'}`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
