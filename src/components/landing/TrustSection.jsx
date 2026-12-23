import { motion, useReducedMotion } from 'motion/react'
import { ClipboardCheck, ShieldCheck, Smartphone, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ENTER, STAGGER } from '@/lib/motion'

const TRUST_ICONS = [Smartphone, ShieldCheck, ClipboardCheck, Trash2]

export function TrustSection({ copy }) {
  const { trust } = copy
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="trust-heading" className="py-14 sm:py-20">
      <div className="page-container grid gap-10 lg:grid-cols-12">
        <div className="space-y-3 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <h2 id="trust-heading" className="headline-lg font-display text-foreground">{trust.heading}</h2>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">{trust.subtitle}</p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {trust.points.map((point, index) => {
            const Icon = TRUST_ICONS[index] ?? ShieldCheck
            return (
              <motion.li
                key={point.title}
                className="group flex"
                initial={reduce ? false : { opacity: 0.35, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ ...ENTER, delay: (index % 2) * STAGGER }}
              >
                <Card className="w-full gap-3 p-6 transition-transform duration-500 ease-glass group-hover:-translate-y-1 motion-reduce:transition-none">
                  <span className="mb-3 inline-flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand-orange to-brand-orange-dark text-white shadow-brand transition-transform duration-500 ease-glass group-hover:-rotate-6 motion-reduce:transition-none">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{point.description}</p>
                </Card>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
