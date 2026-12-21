import { QrCode, Smartphone } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function DownloadSection({ copy }) {
  const { download } = copy
  return (
    <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 border-b border-border bg-primary py-16 text-white sm:py-20">
      <div className="page-container grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="space-y-6">
          <h2 id="download-heading" className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {download.heading}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">{download.subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="flex w-full items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-3.5 sm:w-auto">
              <Smartphone className="size-6 text-white" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium text-white/70">{download.googlePlaySub}</p>
                <p className="font-display text-base font-bold text-white">{download.googlePlay}</p>
              </div>
            </div>
            <div className="flex w-full items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-3.5 sm:w-auto">
              <Smartphone className="size-6 text-white" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium text-white/70">{download.appStoreSub}</p>
                <p className="font-display text-base font-bold text-white">{download.appStore}</p>
              </div>
            </div>
          </div>
        </div>

        <Card className="hidden w-full max-w-xs flex-col items-center gap-3 border-white/15 bg-white p-6 text-center text-foreground md:flex lg:w-72">
          <div className="flex size-36 items-center justify-center rounded-xl border-2 border-dashed border-border text-muted-foreground">
            <QrCode className="size-12" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-foreground">{download.qrLabel}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">{download.qrNote}</p>
        </Card>
      </div>
    </section>
  )
}
