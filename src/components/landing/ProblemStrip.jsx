import { AlertCircle, BookX, Calculator } from 'lucide-react'
import { Card } from '@/components/ui/card'

const PROBLEM_ICONS = {
  missed: BookX,
  billing: Calculator,
  dues: AlertCircle,
}

export function ProblemStrip({ copy }) {
  const { problems } = copy

  return (
    <section
      aria-labelledby="problems-heading"
      className="border-b border-border bg-muted/40 py-14 sm:py-16"
    >
      <div className="page-container space-y-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="problems-heading"
            className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {problems.heading}
          </h2>
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-brand-navy dark:bg-foreground/60" />
            <span className="h-1 w-4 rounded-full bg-brand-orange" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {problems.items.map((item, idx) => {
            const Icon = PROBLEM_ICONS[item.id] ?? AlertCircle
            return (
              <Card
                key={item.id}
                className="flex flex-col justify-between gap-5 border-border bg-card p-6 shadow-brand transition-colors duration-150 ease-out hover:border-brand-navy/30 motion-reduce:transition-none dark:hover:border-foreground/25"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-orange-soft text-brand-navy dark:bg-secondary dark:text-brand-orange-light">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <p className="border-t border-border pt-3.5 text-xs font-semibold text-brand-orange-dark dark:text-brand-orange-light">
                  {item.mapsTo}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
