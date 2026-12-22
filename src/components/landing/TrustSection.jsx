import { ClipboardCheck, ShieldCheck, Smartphone, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'

const TRUST_ICONS = [Smartphone, ShieldCheck, ClipboardCheck, Trash2]

export function TrustSection({ copy }) {
  const { trust } = copy

  return (
    <section
      aria-labelledby="trust-heading"
      className="border-b border-border bg-muted/40 py-16 sm:py-20"
    >
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2
            id="trust-heading"
            className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {trust.heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {trust.subtitle}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {trust.points.map((point, index) => {
            const Icon = TRUST_ICONS[index] ?? ShieldCheck
            return (
              <li key={point.title} className="flex">
                <Card
                  className="w-full space-y-3 border-border bg-card p-5 shadow-brand sm:p-6"
                >
                  <div className="inline-flex size-10 items-center justify-center rounded-lg bg-secondary text-brand-navy dark:text-brand-orange-light">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {point.description}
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

