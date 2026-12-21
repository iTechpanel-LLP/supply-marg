import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FaqSection({ copy }) {
  const { faq } = copy
  const [openIndex, setOpenIndex] = useState(0)

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-border bg-muted/40 py-16 sm:py-20"
    >
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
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

          <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-brand lg:col-span-8">
            {faq.items.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? panelId : undefined}
                      onClick={() => handleToggle(idx)}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-foreground outline-none transition-colors duration-150 ease-out hover:bg-muted/50 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6 sm:text-base"
                    >
                      <span>{item.q}</span>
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
                      {item.a}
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

