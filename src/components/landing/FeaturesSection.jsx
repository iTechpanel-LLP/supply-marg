import { useEffect, useState } from 'react'
import {
  BarChart3,
  Bell,
  Building2,
  CalendarCheck2,
  ClipboardList,
  CreditCard,
  FileText,
  LifeBuoy,
  MapPin,
  MessageSquareHeart,
  Package,
  PlayCircle,
  ReceiptIndianRupee,
  RefreshCcw,
  Route,
  Search,
  UserPlus,
  Users,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { ENTER, STAGGER } from '@/lib/motion'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const TAB_ICONS = {
  suppliers: [Users, UserPlus, Package, CalendarCheck2, Route, ReceiptIndianRupee],
  customers: [Search, ClipboardList, FileText, CreditCard, RefreshCcw, Bell],
  staff: [Route, CalendarCheck2, MapPin, PlayCircle, ClipboardList],
}

const MORE_SUPPLIER_ICONS = [Users, BarChart3, MessageSquareHeart, Building2, LifeBuoy]

export function FeaturesSection({ copy }) {
  const reduce = useReducedMotion()
  const { features } = copy
  const [activeTab, setActiveTab] = useState('suppliers')

  // When navigating to #suppliers via header/footer links (including repeated clicks),
  // ensure the Suppliers tab is activated.
  useEffect(() => {
    const syncSupplierHash = () => {
      if (window.location.hash === '#suppliers') {
        setActiveTab('suppliers')
      }
    }
    const handleAnchorClick = (event) => {
      const link = event.target.closest?.('a[href="#suppliers"]')
      if (link) {
        setActiveTab('suppliers')
      }
    }
    syncSupplierHash()
    window.addEventListener('hashchange', syncSupplierHash)
    document.addEventListener('click', handleAnchorClick)
    return () => {
      window.removeEventListener('hashchange', syncSupplierHash)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  const currentCards = features.cards[activeTab] ?? features.cards.suppliers
  const currentIcons = TAB_ICONS[activeTab] ?? TAB_ICONS.suppliers

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 py-10 sm:py-14"
    >
      {/* Anchor alias so #suppliers link scrolls straight to the supplier features */}
      <span id="suppliers" className="scroll-mt-24" aria-hidden="true" />

      <div className="page-container space-y-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2
              id="features-heading"
              className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {features.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {features.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={features.heading}
            onKeyDown={(event) => {
              const ids = features.tabs.map((t) => t.id)
              const index = ids.indexOf(activeTab)
              let next = null
              if (event.key === 'ArrowRight') next = ids[(index + 1) % ids.length]
              if (event.key === 'ArrowLeft') next = ids[(index - 1 + ids.length) % ids.length]
              if (event.key === 'Home') next = ids[0]
              if (event.key === 'End') next = ids[ids.length - 1]
              if (!next) return
              event.preventDefault()
              setActiveTab(next)
              document.getElementById(`tab-${next}`)?.focus()
            }}
            className="grid w-full grid-cols-3 rounded-full border border-border bg-muted p-1 sm:inline-flex sm:w-auto"
          >
            {features.tabs.map((tab) => {
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={selected ? `panel-${tab.id}` : undefined}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'min-h-11 cursor-pointer rounded-full px-1.5 py-1.5 text-xs leading-tight sm:shrink-0 sm:whitespace-nowrap sm:px-4 sm:py-2 sm:text-sm font-semibold outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted',
                    selected
                      ? 'bg-primary text-primary-foreground shadow-brand'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`tab-${activeTab}`}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-3 lg:gap-6 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
            {currentCards.map((card, index) => {
              const Icon = currentIcons[index] ?? ClipboardList
              return (
                <motion.div
                  key={`${activeTab}-${card.title}`}
                  className="flex"
                  initial={reduce ? false : { opacity: 0.35, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...ENTER, delay: (index % 3) * STAGGER }}
                >
                <Card
                  className="group w-full gap-3.5 p-5 transition-[translate,box-shadow,border-color] duration-500 ease-glass hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-[0_24px_44px_-26px_rgb(4_41_90/0.5)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-brand-navy transition-[background-color,color,rotate] duration-500 ease-glass group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 group-hover:bg-brand-orange-dark group-hover:text-white dark:text-brand-orange-light">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </Card>
                </motion.div>
              )
            })}
          </div>

          {activeTab === 'suppliers' && (
            <div className="glass rounded-3xl p-5 sm:p-6">
              <p className="mb-4 font-display text-base font-bold text-foreground">
                {features.moreSuppliersLabel}
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-5 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
                {features.moreSuppliers.map((item, idx) => {
                  const Icon = MORE_SUPPLIER_ICONS[idx] ?? Users
                  return (
                    <div key={item.title} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-foreground">
                        <Icon
                          className="size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                          aria-hidden="true"
                        />
                        <p className="font-display text-sm font-bold">{item.title}</p>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

