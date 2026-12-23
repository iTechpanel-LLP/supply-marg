import { Segmented } from '@/components/ui/segmented'
import { motion, useReducedMotion } from 'motion/react'
import { EASE, ENTER, STAGGER } from '@/lib/motion'
import { useState } from 'react'
import { Check, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { fetchPublicPlans } from '@/lib/publicApi'
import { usePublicData } from '@/hooks/usePublicData'
import { Skeleton } from '@/components/ui/skeleton'
import { formatInr } from '@/lib/format'

// The free trial first, then plans from cheapest to dearest.
const rank = (plan) => (plan.isTrial ? -1 : (plan.pricing?.monthly?.price ?? plan.salePrice ?? Infinity))

export function PricingSection({ copy, language }) {
  const reduce = useReducedMotion()
  const { pricing } = copy
  const [billingCycle, setBillingCycle] = useState('monthly')
  const { status, data, retry } = usePublicData(fetchPublicPlans, language)
  const plans = (data ?? []).filter(
    (plan) => plan.billingCycle === billingCycle || plan.billingCycle === 'both',
  )
  const price = (plan) => (plan.isTrial ? -1 : (plan.salePrice ?? Number.MAX_SAFE_INTEGER))
  plans.sort((a, b) => price(a) - price(b))

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="page-container space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2
              id="pricing-heading"
              className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {pricing.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {pricing.subtitle}
            </p>
          </div>

          <Segmented
            label={`${pricing.monthlyLabel} / ${pricing.yearlyLabel}`}
            options={[{ value: 'monthly', label: pricing.monthlyLabel }, { value: 'yearly', label: pricing.yearlyLabel }]}
            value={billingCycle}
            onChange={setBillingCycle}
            className="w-full max-w-xs"
          />
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-border bg-brand-orange-soft px-4 py-3.5 text-sm text-brand-navy dark:bg-secondary dark:text-foreground sm:px-5">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p className="font-medium">{pricing.customerFreeNote}</p>
        </div>

        {status === 'loading' && (
          <div role="status" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <span className="sr-only">{pricing.loading}</span>
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-5 glass rounded-3xl p-6 sm:p-8">
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-10 w-2/5" />
                <Skeleton className="h-24 w-full" />
                <div className="space-y-2.5">
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-11/12" />
                  <Skeleton className="h-3.5 w-4/5" />
                </div>
              </div>
            ))}
          </div>
        )}
        {status === 'error' && (
          <div role="alert" className="flex flex-wrap items-center gap-3 text-sm">
            <p className="text-destructive">{pricing.loadError}</p>
            <Button type="button" variant="outline" size="sm" onClick={retry}>{pricing.retry}</Button>
          </div>
        )}
        {status === 'ready' && plans.length === 0 && (
          <p className="text-sm text-muted-foreground">{pricing.empty}</p>
        )}

        <ul className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${plans.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'}`}>
          {[...plans].sort((x, y) => rank(x) - rank(y)).map((plan, order) => {
            const priceSuffix = billingCycle === 'yearly' ? pricing.perYear : pricing.perMonth
            const cyclePricing =
              billingCycle === 'yearly' ? plan.pricing?.yearly : plan.pricing?.monthly
            const displayPrice =
              cyclePricing?.price ?? plan.salePrice ?? (plan.isTrial ? 0 : null)
            const perMonthPrice =
              billingCycle === 'yearly' ? (cyclePricing?.perMonthPrice ?? null) : null
            const savePercentage =
              billingCycle === 'yearly' ? (cyclePricing?.savePercentage ?? 0) : 0

            return (
              <motion.li
                key={plan.id}
                className={cn('flex', plan.recommended && 'xl:-mt-4 xl:mb-4')}
                initial={reduce ? false : { opacity: 0.35, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...ENTER, delay: order * STAGGER }}
              >
                <Card
                  className={cn(
                    'relative flex w-full flex-col justify-between gap-6 p-6 transition-[translate,box-shadow] duration-500 ease-glass hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgb(4_41_90/0.5)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8',
                    plan.recommended
                      ? 'border-2 border-brand-orange-dark bg-brand-orange-soft/25 shadow-[0_30px_70px_-28px_rgb(233_87_13/0.6)] dark:bg-secondary/35'
                      : 'border-border hover:border-brand-navy/30 dark:hover:border-foreground/25',
                  )}
                >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {plan.isTrial && (
                        <Badge variant="secondary">{pricing.trialBadge}</Badge>
                      )}
                      {plan.recommended && (
                        <Badge className="border-transparent bg-brand-orange-dark text-white">
                          {pricing.recommendedBadge}
                        </Badge>
                      )}
                    </div>
                  </div>
                  {plan.description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
                  )}

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <motion.span
                        key={billingCycle}
                        className="font-display text-4xl font-extrabold tabular-nums text-foreground"
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                      >
                        {displayPrice === 0
                          ? pricing.freeLabel
                          : displayPrice != null
                            ? formatInr(displayPrice)
                            : '—'}
                      </motion.span>
                      {displayPrice > 0 && (
                        <span className="text-sm font-medium text-muted-foreground">{priceSuffix}</span>
                      )}
                    </div>
                    {(perMonthPrice != null || savePercentage > 0) && (
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                        {perMonthPrice != null && (
                          <span className="tabular-nums">
                            {formatInr(Math.round(perMonthPrice))}{pricing.perMonth}
                          </span>
                        )}
                        {savePercentage > 0 && (
                          <span className="rounded-full bg-brand-orange-dark px-2 py-0.5 font-semibold text-white">
                            {language === 'hi' ? `${savePercentage}% बचत` : `Save ${savePercentage}%`}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 border-y border-border py-3 text-xs font-semibold text-foreground">
                    <span className="rounded-md bg-secondary px-2.5 py-1">
                      {plan.limits?.customers ?? pricing.unlimitedLabel} {pricing.customersLabel}
                    </span>
                    <span className="rounded-md bg-secondary px-2.5 py-1">
                      {plan.limits?.supplierStaff ?? pricing.unlimitedLabel} {pricing.staffLabel}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm text-foreground">
                    {(plan.features ?? []).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  size="lg"
                  className={cn(
                    'w-full',
                    plan.recommended ? 'bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90' : '',
                  )}
                  variant={plan.recommended ? 'default' : 'outline'}
                >
                  <a href="#download">
                    {plan.isTrial ? pricing.trialCta : pricing.choosePlanCta}
                  </a>
                </Button>
                </Card>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
