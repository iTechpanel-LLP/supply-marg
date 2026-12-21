import { useRef, useState } from 'react'
import { CheckCircle2, ClipboardList, MapPin, Receipt, Route, Users, Wallet, Bell } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const CARD_ICONS = [ClipboardList, Users, Receipt, Wallet, Route, Bell, MapPin, CheckCircle2]

export function FeaturesSection({ copy }) {
  const { features } = copy
  const tabs = features.tabs
  const [activeId, setActiveId] = useState(tabs[0].id)
  const tabRefs = useRef({})
  const cards = features.cards[activeId] ?? []

  const focusTab = (index) => {
    const next = tabs[(index + tabs.length) % tabs.length]
    setActiveId(next.id)
    tabRefs.current[next.id]?.focus()
  }

  const onTabKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusTab(index - 1)
    }
  }

  return (
    <section id="features" aria-labelledby="features-heading" className="scroll-mt-24 border-b border-border bg-muted/50 py-16 sm:py-20">
      <div className="page-container space-y-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl space-y-3">
            <h2 id="features-heading" className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
              {features.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{features.subtitle}</p>
          </div>

          <div role="tablist" aria-label={features.heading} className="inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-card p-1">
            {tabs.map((tab, index) => {
              const selected = tab.id === activeId
              return (
                <button
                  key={tab.id}
                  ref={(el) => (tabRefs.current[tab.id] = el)}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cn(
                    'min-h-10 rounded-full px-4 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    selected ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div role="tabpanel" id={`panel-${activeId}`} aria-labelledby={`tab-${activeId}`} className="space-y-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => {
              const Icon = CARD_ICONS[index % CARD_ICONS.length]
              return (
                <li key={card.title}>
                  <Card className="h-full p-6 transition-shadow hover:shadow-lift">
                    <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand-orange-soft text-primary dark:bg-secondary">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-foreground">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                  </Card>
                </li>
              )
            })}
          </ul>

          {activeId === 'suppliers' && features.moreSuppliers?.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="kicker">{features.moreSuppliersLabel}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {features.moreSuppliers.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-delivered dark:text-brand-orange-light" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
