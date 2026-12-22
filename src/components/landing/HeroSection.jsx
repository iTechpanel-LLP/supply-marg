import { ArrowRight, CheckCircle2, Clock3, Languages, QrCode, SkipForward, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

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

export function HeroSection({ copy, language = 'en' }) {
  const { hero } = copy
  const highlights =
    language === 'hi'
      ? [
          { Icon: CheckCircle2, label: 'कॉपी-रजिस्टर की ज़रूरत नहीं' },
          { Icon: QrCode, label: 'सीधा UPI QR पेमेंट' },
          { Icon: Languages, label: 'अंग्रेज़ी और हिन्दी' },
        ]
      : [
          { Icon: CheckCircle2, label: 'No notebook needed' },
          { Icon: QrCode, label: 'Direct UPI QR' },
          { Icon: Languages, label: 'English & हिन्दी' },
        ]

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Soft brand corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 size-96 rounded-full bg-brand-orange-soft/80 blur-3xl dark:bg-brand-orange/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-0 size-80 rounded-full bg-brand-navy-soft blur-3xl dark:bg-brand-navy-light/15"
      />

      <div className="page-container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Copy & CTAs */}
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-brand-orange-soft px-3.5 py-1.5 text-xs font-semibold text-brand-navy shadow-brand dark:bg-secondary dark:text-foreground">
            <span className="size-2 rounded-full bg-brand-orange" aria-hidden="true" />
            <span>{hero.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {hero.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="min-h-12 w-full bg-brand-orange-dark px-7 text-white shadow-brand transition-colors duration-150 ease-out hover:bg-brand-orange-dark/90 motion-reduce:transition-none sm:w-auto"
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
              className="min-h-12 w-full px-7 sm:w-auto"
            >
              <a href="#customers">{hero.secondaryCta}</a>
            </Button>
          </div>

          {/* Crisp Mini Highlights */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border pt-5 text-sm font-medium text-foreground/85">
            {highlights.map(({ Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <Icon
                  className="size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Truck className="size-4 shrink-0" aria-hidden="true" />
            <span>{hero.trustLine}</span>
          </div>
        </div>

        {/* Right: Phone mockup showing today's route + monthly bill card */}
        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none lg:pl-4">
          <div className="relative mx-auto w-full max-w-[370px]">
            {/* Phone Frame */}
            <div className="overflow-hidden rounded-[32px] border-[7px] border-brand-navy bg-card shadow-brand dark:border-border">
              {/* Simulated top speaker notch */}
              <div className="flex items-center justify-center bg-brand-navy pt-2.5 pb-1 dark:bg-secondary">
                <span className="h-1.5 w-16 rounded-full bg-white/25 dark:bg-foreground/20" aria-hidden="true" />
              </div>

              {/* Top Phone Header */}
              <div className="flex items-center justify-between bg-brand-navy px-5 pt-2 pb-4 text-white dark:bg-secondary dark:text-foreground">
                <div>
                  <p className="font-display text-sm font-bold">{hero.mockup.routeLabel}</p>
                  <p className="text-xs text-white/80 dark:text-muted-foreground">
                    {hero.mockup.shift}
                  </p>
                </div>
                <span className="h-1.5 w-8 rounded-full bg-brand-orange" aria-hidden="true" />
              </div>

              {/* Status Summary Strip */}
              <div className="border-b border-border bg-muted/70 px-5 py-2.5 text-xs font-semibold text-muted-foreground">
                {hero.mockup.statusSummary}
              </div>

              {/* Delivery Rows */}
              <div className="divide-y divide-border px-5">
                {hero.mockup.rows.map((row) => {
                  const cfg = STATUS_STYLES[row.status] ?? STATUS_STYLES.pending
                  const Icon = cfg.Icon
                  return (
                    <div key={row.name} className="flex items-center justify-between gap-3 py-4">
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

              {/* Bottom home indicator */}
              <div className="bg-muted/40 px-5 py-3.5 text-center">
                <span className="inline-block h-1 w-24 rounded-full bg-border" aria-hidden="true" />
              </div>
            </div>

            {/* Overlapping Monthly Bill Card */}
            <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-brand ring-1 ring-border/40 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-10 sm:w-[272px]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  {hero.mockup.billLabel}
                </p>
                <Badge className="border-transparent bg-status-pending text-status-pending-foreground">
                  {hero.mockup.billBadge}
                </Badge>
              </div>
              <div className="mt-2.5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-foreground">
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
    </section>
  )
}
