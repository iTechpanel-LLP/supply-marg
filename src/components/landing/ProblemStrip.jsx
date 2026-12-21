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
    <section aria-labelledby="problems-heading" className="border-b border-border py-16 sm:py-20">
      <div className="page-container space-y-10">
        <h2 id="problems-heading" className="max-w-2xl font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
          {problems.heading}
        </h2>

        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {problems.items.map((item) => {
            const Icon = PROBLEM_ICONS[item.id] ?? AlertCircle
            return (
              <li key={item.id}>
                <Card className="flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:border-primary/30">
                  <div className="space-y-3.5">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-orange-soft text-primary dark:bg-secondary dark:text-brand-orange-light">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                  <p className="border-t border-border pt-3.5 text-xs font-semibold text-brand-orange-dark dark:text-brand-orange-light">
                    {item.mapsTo}
                  </p>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
