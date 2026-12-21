import { Card } from '@/components/ui/card'

function StepList({ steps, title, tone }) {
  return (
    <div className="space-y-5">
      <h3 className="flex items-center gap-3 font-display text-lg font-bold text-foreground">
        <span className={tone === 'customer' ? 'size-2.5 rounded-full bg-status-delivered' : 'size-2.5 rounded-full bg-brand-orange'} aria-hidden="true" />
        {title}
      </h3>
      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Card className="flex gap-4 p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange-soft font-display text-sm font-bold text-brand-orange-dark">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="font-display text-base font-bold text-foreground">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function HowItWorksSection({ copy }) {
  const { howItWorks: h } = copy
  return (
    <section id="how" aria-labelledby="how-heading" className="scroll-mt-24 border-b border-border bg-muted/50 py-16 sm:py-20">
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 id="how-heading" className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
            {h.heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{h.subtitle}</p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <StepList title={h.supplierTitle} steps={h.supplierSteps} tone="supplier" />
          <StepList title={h.customerTitle} steps={h.customerSteps} tone="customer" />
        </div>
      </div>
    </section>
  )
}
