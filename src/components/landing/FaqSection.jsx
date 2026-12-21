import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { fetchPublicFaqs } from '@/lib/publicApi'
import { usePublicData } from '@/hooks/usePublicData'
import { Skeleton } from '@/components/ui/skeleton'

const ROLE_TABS = ['supplier', 'customer']

// Answers use native <details>, so they open without JavaScript and stay accessible.
export function FaqSection({ copy, language }) {
  const f = copy.faq
  const [role, setRole] = useState('supplier')
  const tabLabel = { supplier: f.supplierTab, customer: f.customerTab }
  const current = usePublicData(fetchPublicFaqs, `${role}|${language}`)

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-b border-border bg-muted/50 py-16 sm:py-20">
      <div className="page-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="space-y-5">
          <div className="space-y-3">
            <h2 id="faq-heading" className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
              {f.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{f.subtitle}</p>
          </div>
          <div role="tablist" aria-label={f.heading} className="inline-flex rounded-full border border-border bg-card p-1 text-sm font-semibold">
            {ROLE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`faq-tab-${tab}`}
                aria-selected={role === tab}
                aria-controls="faq-panel"
                onClick={() => setRole(tab)}
                className={cn(
                  'min-h-9 rounded-full px-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  role === tab ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {tabLabel[tab]}
              </button>
            ))}
          </div>
        </div>

        <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${role}`}>
          {current.status === 'loading' ? (
            <div role="status" className="space-y-2 rounded-xl border border-border bg-card p-5">
              <span className="sr-only">{f.loading}</span>
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : current.status === 'error' ? (
            <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6">
              <p className="text-sm text-destructive">{f.loadError}</p>
              <Button type="button" variant="outline" size="sm" onClick={current.retry}>{f.retry}</Button>
            </div>
          ) : current.data.length === 0 ? (
            <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">{f.empty}</p>
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
              {current.data.map((item, index) => (
                <details key={item.id} open={index === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6">
                    <span>{item.question}</span>
                    <ChevronDown className="size-4 shrink-0 text-brand-orange-dark transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">{item.answer}</div>
                </details>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
