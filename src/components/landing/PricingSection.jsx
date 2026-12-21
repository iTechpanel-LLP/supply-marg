import { useState } from 'react'
import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatInr } from '@/lib/format'
import { fetchPublicPlans } from '@/lib/publicApi'
import { usePublicData } from '@/hooks/usePublicData'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function PricingSection({ copy, language }) {
  const p = copy.pricing
  const [cycle, setCycle] = useState('monthly')
  const plans = usePublicData(fetchPublicPlans, language)
  const suffix = cycle === 'yearly' ? p.perYear : p.perMonth

  const visible = plans.status === 'ready'
    ? plans.data.filter((plan) => plan.billingCycle === cycle)
    : []

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 border-b border-border bg-muted/50 py-16 sm:py-20">
      <div className="page-container space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 id="pricing-heading" className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
              {p.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{p.subtitle}</p>
          </div>

          <div role="group" aria-label={p.heading} className="inline-flex shrink-0 rounded-full border border-border bg-card p-1 text-sm font-semibold">
            {[
              { id: 'monthly', label: p.monthlyLabel },
              { id: 'yearly', label: p.yearlyLabel },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={cycle === option.id}
                onClick={() => setCycle(option.id)}
                className={cn(
                  'min-h-9 rounded-full px-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  cycle === option.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {option.label}
                {option.id === 'yearly' && <span className="ml-1.5 text-[11px] font-bold text-brand-orange-dark dark:text-brand-orange-light">{p.saveBadge}</span>}
              </button>
            ))}
          </div>
        </div>

        {plans.status === 'loading' ? (
          <div role="status" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <span className="sr-only">{p.loading}</span>
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-72 w-full rounded-xl" />
            ))}
          </div>
        ) : plans.status === 'error' ? (
          <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6">
            <p className="text-sm text-destructive">{p.loadError}</p>
            <Button type="button" variant="outline" size="sm" onClick={plans.retry}>{p.retry}</Button>
          </div>
        ) : visible.length === 0 ? (
          <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">{p.empty}</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((plan) => {
              const recommended = Boolean(plan.recommended)
              const hasSaving = plan.saveAmount > 0 && plan.regularPrice > plan.salePrice
              return (
                <li key={plan.id} className="flex">
                  <Card
                    className={cn(
                      'relative flex w-full flex-col gap-6 p-6 sm:p-7',
                      recommended && 'border-primary shadow-lift ring-1 ring-primary',
                    )}
                  >
                    {recommended && (
                      <span className="absolute -top-3 left-6 rounded-full bg-brand-orange-dark px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                        {p.recommendedBadge}
                      </span>
                    )}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
                        {plan.isTrial && <Badge variant="soft">{p.trialBadge}</Badge>}
                      </div>
                      {plan.description && <p className="text-sm leading-relaxed text-muted-foreground">{plan.description}</p>}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-4xl font-bold tabular-nums text-foreground">
                          {plan.salePrice === 0 ? p.freeLabel : formatInr(plan.salePrice)}
                        </span>
                        {plan.salePrice > 0 && <span className="text-sm text-muted-foreground">{suffix}</span>}
                      </div>
                      {hasSaving && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          <span className="line-through tabular-nums">{formatInr(plan.regularPrice)}</span>
                        </p>
                      )}
                    </div>

                    <ul className="flex gap-4 text-xs font-semibold text-muted-foreground">
                      <li>{plan.limits?.customers ?? p.unlimitedLabel} {p.customersLabel}</li>
                      <li>{plan.limits?.supplierStaff ?? p.unlimitedLabel} {p.staffLabel}</li>
                    </ul>

                    <ul className="grid flex-1 gap-2.5">
                      {(plan.features ?? []).map((feature) => (
                        <li key={feature} className="flex gap-2.5 text-sm text-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-status-delivered dark:text-brand-orange-light" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button asChild variant={recommended ? 'accent' : 'outline'} className="w-full">
                      <a href="#download">{plan.isTrial ? p.trialCta : p.choosePlanCta}</a>
                    </Button>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}

        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>{p.customerFreeNote}</p>
        </div>
      </div>
    </section>
  )
}
