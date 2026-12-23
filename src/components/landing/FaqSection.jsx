import { Segmented } from '@/components/ui/segmented'
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, LifeBuoy, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fetchPublicFaqs } from '@/lib/publicApi'
import { usePublicData } from '@/hooks/usePublicData'
import { EASE, ENTER, STAGGER } from '@/lib/motion'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

const ROLE_TABS = ['supplier', 'customer']

function FaqItem({ item, id, open, onToggle, index }) {
  const reduce = useReducedMotion()
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0.35, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...ENTER, delay: index * STAGGER }}
      className={cn('glass rounded-3xl transition-[box-shadow] duration-500 ease-glass', open && 'shadow-[0_24px_50px_-24px_rgb(4_41_90/0.45)]')}
    >
      <h3>
        <button
          id={`${id}-button`}
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group flex min-h-18 w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left font-display text-base font-bold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6 sm:text-lg"
        >
          <span>{item.question}</span>
          <span
            aria-hidden="true"
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-full transition-[background-color,color,rotate,scale] duration-500 ease-glass motion-reduce:transition-none',
              open ? 'rotate-45 bg-brand-orange-dark text-white' : 'bg-secondary text-foreground group-hover:scale-110',
            )}
          >
            <Plus className="size-5" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            className="overflow-hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <p className="max-w-2xl px-5 pb-6 text-base leading-relaxed text-muted-foreground sm:px-6">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export function FaqSection({ copy, language }) {
  const { faq } = copy
  const [role, setRole] = useState('supplier')
  const [openIndex, setOpenIndex] = useState(0)
  const { status, data: faqs, retry } = usePublicData(fetchPublicFaqs, `${role}|${language}`)
  const tabLabel = { supplier: faq.supplierTab, customer: faq.customerTab }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 py-14 sm:py-20">
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 id="faq-heading" className="headline-lg font-display text-foreground">{faq.heading}</h2>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">{faq.subtitle}</p>

            <Segmented
              label={faq.heading}
              options={ROLE_TABS.map((tab) => ({ value: tab, label: tabLabel[tab] }))}
              value={role}
              onChange={(next) => {
                setRole(next)
                setOpenIndex(0)
              }}
              className="w-full max-w-sm"
              buttonClassName="px-3"
            />

            <a
              href={`/support?lang=${language}`}
              className="glass glass-night group flex max-w-sm items-center gap-4 rounded-3xl bg-brand-navy p-5 text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-orange-dark">
                <LifeBuoy className="size-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-bold">{faq.helpTitle}</span>
                <span className="block text-sm text-white/75">{faq.helpBody}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 transition-transform duration-500 ease-glass group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7">
            {status === 'loading' && (
              <div className="space-y-3" role="status">
                <span className="sr-only">{faq.loading}</span>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="glass flex min-h-18 items-center rounded-3xl px-6">
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                ))}
              </div>
            )}
            {status === 'error' && (
              <div role="alert" className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <p className="text-destructive">{faq.loadError}</p>
                <Button type="button" variant="outline" size="sm" onClick={retry}>{faq.retry}</Button>
              </div>
            )}
            {status === 'ready' && faqs.length === 0 && <p className="text-sm text-muted-foreground">{faq.empty}</p>}
            {status === 'ready' && (
              <ul className="space-y-3">
                {faqs.map((item, index) => (
                  <FaqItem
                    key={`${role}-${item.id}`}
                    id={`faq-${role}-${index}`}
                    item={item}
                    index={index}
                    open={openIndex === index}
                    onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
