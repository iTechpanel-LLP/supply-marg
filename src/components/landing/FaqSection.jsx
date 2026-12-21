import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fetchPublicFaqs } from '@/lib/publicApi'
import { usePublicData } from '@/hooks/usePublicData'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

const ROLE_TABS = ['supplier', 'customer']

export function FaqSection({ copy, language }) {
  const { faq } = copy
  const [role, setRole] = useState('supplier')
  const [openIndex, setOpenIndex] = useState(0)
  const { status, data: faqs, retry } = usePublicData(fetchPublicFaqs, `${role}|${language}`)

  const tabLabel = { supplier: faq.supplierTab, customer: faq.customerTab }

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  const handleRoleChange = (nextRole) => {
    setRole(nextRole)
    setOpenIndex(0)
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-border bg-muted/40 py-16 sm:py-20"
    >
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2">
              <h2
                id="faq-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
              >
                {faq.heading}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {faq.subtitle}
              </p>
            </div>
            <div
              role="group"
              aria-label={faq.heading}
              className="inline-flex w-fit items-center rounded-lg border border-border bg-muted p-1"
            >
              {ROLE_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={role === tab}
                  onClick={() => handleRoleChange(tab)}
                  className={cn(
                    'min-h-9 cursor-pointer rounded-md px-4 text-sm font-semibold outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted',
                    role === tab
                      ? 'bg-primary text-primary-foreground shadow-brand'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {tabLabel[tab]}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-brand lg:col-span-8">
            {status === 'loading' && (
              <div className="space-y-px" role="status">
                <span className="sr-only">{faq.loading}</span>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex min-h-14 items-center px-5 py-4 sm:px-6">
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                ))}
              </div>
            )}
            {status === 'error' && (
              <div role="alert" className="flex flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm sm:px-6">
                <p className="text-destructive">{faq.loadError}</p>
                <Button type="button" variant="outline" size="sm" onClick={retry}>{faq.retry}</Button>
              </div>
            )}
            {status === 'ready' && faqs.length === 0 && (
              <p className="px-5 py-6 text-sm text-muted-foreground sm:px-6">{faq.empty}</p>
            )}
            {status === 'ready' && faqs.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${role}-${idx}`
              const buttonId = `faq-button-${role}-${idx}`
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? panelId : undefined}
                      onClick={() => handleToggle(idx)}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-foreground outline-none transition-colors duration-150 ease-out hover:bg-muted/50 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6 sm:text-base"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          'size-5 shrink-0 text-muted-foreground transition-transform duration-150 ease-out motion-reduce:transition-none',
                          isOpen && 'rotate-180 text-foreground',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
