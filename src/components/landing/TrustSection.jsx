import { ClipboardCheck, ShieldCheck, Smartphone, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'

const TRUST_ICONS = [Smartphone, ShieldCheck, ClipboardCheck, Trash2]

export function TrustSection({ copy }) {
  const { trust } = copy
  return (
    <section aria-labelledby="trust-heading" className="border-b border-border py-16 sm:py-20">
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 id="trust-heading" className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
            {trust.heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{trust.subtitle}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.points.map((point, index) => {
            const Icon = TRUST_ICONS[index % TRUST_ICONS.length]
            return (
              <li key={point.title}>
                <Card className="h-full p-6">
                  <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-status-delivered/10 text-status-delivered dark:bg-secondary dark:text-brand-orange-light">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
