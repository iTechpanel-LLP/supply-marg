import { QrCode, Smartphone } from 'lucide-react'
import { Card } from '@/components/ui/card'

function PlayStoreBadge({ sub, label }) {
  return (
    <a
      href="#download"
      className="inline-flex min-h-14 items-center gap-3 rounded-lg bg-brand-navy px-5 py-2.5 text-white outline-none transition-opacity duration-150 ease-out hover:opacity-90 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border dark:border-border dark:bg-secondary dark:text-foreground"
    >
      <Smartphone className="size-6 shrink-0" aria-hidden="true" />
      <span className="text-left leading-tight">
        <span className="block text-[11px] font-medium opacity-85">{sub}</span>
        <span className="block font-display text-base font-bold">{label}</span>
      </span>
    </a>
  )
}

function AppStoreBadge({ sub, label }) {
  return (
    <a
      href="#download"
      className="inline-flex min-h-14 items-center gap-3 rounded-lg border border-border bg-background px-5 py-2.5 text-foreground outline-none transition-colors duration-150 ease-out hover:bg-secondary motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Smartphone className="size-6 shrink-0" aria-hidden="true" />
      <span className="text-left leading-tight">
        <span className="block text-[11px] font-medium text-muted-foreground">{sub}</span>
        <span className="block font-display text-base font-bold">{label}</span>
      </span>
    </a>
  )
}

export function DownloadSection({ copy }) {
  const { download } = copy

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-20"
    >
      <div className="page-container">
        <Card className="overflow-hidden border-border bg-brand-navy p-6 text-white shadow-brand dark:bg-card sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-1.5 w-10 rounded-full bg-white/80" />
                <span className="h-1.5 w-4 rounded-full bg-brand-orange" />
              </div>

              <h2
                id="download-heading"
                className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl"
              >
                {download.heading}
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                {download.subtitle}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <PlayStoreBadge sub={download.googlePlaySub} label={download.googlePlay} />
                <AppStoreBadge sub={download.appStoreSub} label={download.appStore} />
              </div>

              <p className="text-xs text-white/70">{download.qrNote}</p>
            </div>

            <div className="flex flex-col items-center justify-center lg:col-span-4 lg:items-end">
              <div className="rounded-xl border border-border bg-white p-5 text-center text-brand-navy shadow-brand">
                <div
                  className="mx-auto flex size-32 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50"
                  role="img"
                  aria-label={download.qrLabel}
                >
                  <QrCode className="size-20 text-brand-navy" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs font-semibold text-brand-navy">{download.qrLabel}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

