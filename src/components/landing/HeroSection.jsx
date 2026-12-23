import {
  AlertCircle,
  ArrowRight,
  BookX,
  Calculator,
  CheckCircle2,
  Clock3,
  QrCode,
  SkipForward,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const PROBLEM_ICONS = {
  missed: BookX,
  billing: Calculator,
  dues: AlertCircle,
}

const STATUS_STYLES = {
  delivered: {
    className: 'bg-status-delivered text-status-delivered-foreground border-transparent',
    Icon: CheckCircle2,
  },
  pending: {
    className: 'bg-status-pending text-status-pending-foreground border-transparent',
    Icon: Clock3,
  },
  skipped: {
    className: 'bg-status-skipped text-status-skipped-foreground border-border',
    Icon: SkipForward,
  },
}

export function HeroSection({ copy }) {
  const { hero, problems } = copy

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-brand-navy-dark py-12 text-white sm:py-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-32 size-[32rem] rounded-full bg-brand-orange/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-24 size-[34rem] rounded-full bg-brand-navy-light/55 blur-3xl"
      />

      <div className="page-container relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-5 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md">
            <span className="size-2 rounded-full bg-brand-orange-light ring-2 ring-brand-orange-light/30" aria-hidden="true" />
            <span>{hero.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]"
          >
            {hero.title}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base sm:leading-7">
            {hero.subtitle}
          </p>

          <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="min-h-11 w-full bg-brand-orange-dark px-6 text-white shadow-lg shadow-black/20 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-orange-dark/90 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
            >
              <a href="#pricing">
                <span>{hero.primaryCta}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-11 w-full border-white/25 bg-white/5 px-6 text-white transition-colors hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <a href="#how">{hero.secondaryCta}</a>
            </Button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none lg:pl-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-6 bottom-2 rounded-[3rem] bg-brand-orange/10 blur-2xl"
          />
          <div className="relative mx-auto w-full max-w-[330px]">
            <div className="overflow-hidden rounded-[28px] border-[6px] border-white/20 bg-card shadow-2xl shadow-black/30">
              <div className="flex items-center justify-center bg-brand-navy pt-2 pb-0.5 dark:bg-secondary">
                <span className="h-1 w-14 rounded-full bg-white/25 dark:bg-foreground/20" aria-hidden="true" />
              </div>

              <div className="flex items-center justify-between bg-brand-navy px-4 pt-1.5 pb-3 text-white dark:bg-secondary dark:text-foreground">
                <div>
                  <p className="font-display text-sm font-bold">{hero.mockup.routeLabel}</p>
                  <p className="text-xs text-white/80 dark:text-muted-foreground">
                    {hero.mockup.shift}
                  </p>
                </div>
                <span className="h-1.5 w-8 rounded-full bg-brand-orange" aria-hidden="true" />
              </div>

              <div className="border-b border-border bg-muted/70 px-4 py-2 text-xs font-semibold text-muted-foreground">
                {hero.mockup.statusSummary}
              </div>

              <div className="divide-y divide-border px-4">
                {hero.mockup.rows.map((row) => {
                  const cfg = STATUS_STYLES[row.status] ?? STATUS_STYLES.pending
                  const Icon = cfg.Icon
                  return (
                    <div key={row.name} className="flex items-center justify-between gap-3 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-foreground">
                          {row.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">{row.item}</p>
                      </div>
                      <Badge className={cn('shrink-0 gap-1', cfg.className)}>
                        <Icon className="size-3" aria-hidden="true" />
                        <span>{row.label}</span>
                      </Badge>
                    </div>
                  )
                })}
              </div>

              <div className="bg-muted/40 px-4 py-2.5 text-center">
                <span className="inline-block h-1 w-20 rounded-full bg-border" aria-hidden="true" />
              </div>
            </div>

            <div className="absolute -bottom-4 left-2 w-[210px] rounded-xl border border-border bg-card p-3 shadow-xl shadow-black/20 ring-1 ring-border/40 sm:-bottom-4 sm:-left-8 sm:w-[250px] sm:p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  {hero.mockup.billLabel}
                </p>
                <Badge className="border-transparent bg-status-pending text-status-pending-foreground">
                  {hero.mockup.billBadge}
                </Badge>
              </div>
              <div className="mt-2 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-extrabold tabular-nums text-foreground">
                    {hero.mockup.billAmount}
                  </p>
                  <p className="text-xs text-muted-foreground">{hero.mockup.billSub}</p>
                </div>
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                  <QrCode className="size-5" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact "Move off notebooks" Strip (hidden on mobile) */}
      <div className="page-container relative mt-12 hidden border-t border-white/10 pt-6 md:block">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2
            id="problems-heading"
            className="font-display text-sm font-bold tracking-wide text-white/90 uppercase"
          >
            {problems.heading}
          </h2>
          <span className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-0.5 w-8 rounded-full bg-white/40" />
            <span className="h-0.5 w-3 rounded-full bg-brand-orange-light" />
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {problems.items.map((item) => {
            const Icon = PROBLEM_ICONS[item.id] ?? AlertCircle
            return (
              <li key={item.id} className="flex">
                <div className="flex w-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-sm transition-colors duration-150 ease-out hover:border-brand-orange-light/40 hover:bg-white/[0.09] motion-reduce:transition-none">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-orange/20 text-brand-orange-light">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
