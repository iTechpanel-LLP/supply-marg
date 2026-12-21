import { ArrowRight, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const STATUS_STYLES = {
  delivered: 'bg-status-delivered text-status-delivered-foreground',
  pending: 'bg-status-pending text-status-pending-foreground',
  skipped: 'bg-status-skipped text-status-skipped-foreground',
}

// Static product preview. Not live data, so it renders from copy only.
function AppMockup({ mockup }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[460px]">
      <div className="rounded-2xl border border-border bg-card p-4 shadow-lift sm:p-5 dark:bg-card">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <p className="font-display text-sm font-bold text-foreground">{mockup.routeLabel}</p>
            <p className="text-xs text-muted-foreground">{mockup.shift}</p>
          </div>
          <span className="rounded-full bg-status-delivered px-2.5 py-1 text-[11px] font-semibold text-status-delivered-foreground">
            {mockup.statusSummary}
          </span>
        </div>
        <ul className="mt-3 divide-y divide-border">
          {mockup.rows.map((row) => (
            <li key={row.name} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{row.name}</p>
                <p className="truncate text-xs text-muted-foreground">{row.item}</p>
              </div>
              <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold', STATUS_STYLES[row.status] ?? STATUS_STYLES.pending)}>
                {row.label}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-secondary p-3.5">
          <div>
            <p className="text-xs text-muted-foreground">{mockup.billLabel}</p>
            <p className="font-display text-xl font-bold tabular-nums text-foreground">{mockup.billAmount}</p>
            <p className="text-[11px] text-muted-foreground">{mockup.billSub}</p>
          </div>
          <Badge variant="accent">{mockup.billBadge}</Badge>
        </div>
      </div>
    </div>
  )
}

export function HeroSection({ copy, role = 'supplier', onRoleChange }) {
  const hero = role === 'customer' && copy.hero.customer ? { ...copy.hero, ...copy.hero.customer } : copy.hero

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-border bg-background">
      <div className="page-container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="space-y-6 lg:col-span-6">
          <div role="group" aria-label={copy.roleSwitch.label} className="inline-flex rounded-full border border-border bg-card p-1 text-sm font-semibold">
            {['supplier', 'customer'].map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={role === id}
                onClick={() => onRoleChange?.(id)}
                className={cn(
                  'min-h-9 rounded-full px-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  role === id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {copy.roleSwitch[id]}
              </button>
            ))}
          </div>

          <Badge variant="soft" className="gap-2 px-3.5 py-1.5 text-xs">
            <span className="size-2 rounded-full bg-status-delivered" aria-hidden="true" />
            {hero.badge}
          </Badge>

          <h1 id="hero-heading" className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-heading sm:text-5xl lg:text-5xl">
            {hero.title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{hero.subtitle}</p>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#download">
                {hero.primaryCta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#how">{hero.secondaryCta}</a>
            </Button>
          </div>

          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Truck className="size-4 shrink-0 text-brand-orange-dark" aria-hidden="true" />
            <span>{hero.trustLine}</span>
          </p>
        </div>

        <div className="lg:col-span-6">
          <AppMockup mockup={hero.mockup} />
        </div>
      </div>
    </section>
  )
}
