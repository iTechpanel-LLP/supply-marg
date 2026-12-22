import { Card } from '@/components/ui/card'

function StepColumn({ title, steps, accent = false }) {
  return (
    <Card
      className={`border-border bg-card p-6 shadow-brand transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 border-t-2 ${
        accent ? 'border-t-brand-orange' : 'border-t-brand-navy dark:border-t-brand-navy-light'
      }`}
    >
      <div className="mb-7 flex items-center gap-3">
        <span
          className={`h-1.5 w-8 rounded-full ${accent ? 'bg-brand-orange' : 'bg-brand-navy dark:bg-brand-navy-light'}`}
          aria-hidden="true"
        />
        <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
      </div>

      <ol className="relative space-y-7">
        {/* Vertical timeline rail */}
        <span
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-[17px] w-px bg-border"
        />
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex items-start gap-4">
            <span
              className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ring-4 ring-card ${
                accent
                  ? 'bg-brand-orange-dark text-white'
                  : 'bg-primary text-primary-foreground'
              }`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="space-y-1 pt-0.5">
              <p className="font-display text-base font-bold text-foreground">{step.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}

export function HowItWorksSection({ copy }) {
  const { howItWorks } = copy

  return (
    <section
      id="how"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-border bg-background py-14 sm:py-16"
    >
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2
            id="how-it-works-heading"
            className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {howItWorks.heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <StepColumn title={howItWorks.supplierTitle} steps={howItWorks.supplierSteps} accent />
          <StepColumn title={howItWorks.customerTitle} steps={howItWorks.customerSteps} />
        </div>
      </div>
    </section>
  )
}
