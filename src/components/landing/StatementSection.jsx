import { motion, useReducedMotion } from 'motion/react'
import { CheckCircle2, NotebookPen, ReceiptText, Wallet } from 'lucide-react'
import { Glass } from '@/components/ui/glass'
import { ENTER } from '@/lib/motion'

const ICONS = { missed: NotebookPen, billing: ReceiptText, dues: Wallet }

// Each notebook problem beside how the app solves it.
export function StatementSection({ copy }) {
  const { problems } = copy
  const reduce = useReducedMotion()

  return (
    <section data-own aria-labelledby="problems-heading" className="bg-night py-20 text-white sm:py-28">
      <div className="page-container">
        <h2 id="problems-heading" className="headline-lg mx-auto max-w-4xl text-center font-display">
          {problems.heading}
        </h2>
        <ul className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3 lg:gap-7">
          {problems.items.map((item, index) => {
            const Icon = ICONS[item.id] ?? NotebookPen
            return (
              <motion.li
                key={item.id}
                className="flex"
                // Starts faint, never invisible, so the text is there even if the animation is not.
                initial={reduce ? false : { opacity: 0.35, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={reduce ? { duration: 0 } : { ...ENTER, delay: index * 0.12 }}
              >
                <Glass night className="flex w-full flex-col rounded-3xl p-6 sm:p-8">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-orange-dark text-white">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold">{item.title}</h3>
                  <p className="mt-3 mb-6 text-lg leading-relaxed text-white/80">{item.description}</p>
                  <p className="mt-auto flex items-start gap-3 border-t border-white/20 pt-5 font-semibold text-brand-orange-light">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    {item.mapsTo}
                  </p>
                </Glass>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
