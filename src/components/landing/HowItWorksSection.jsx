import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ENTER } from '@/lib/motion'

// The line draws itself as the list scrolls up, and each step lights as the line reaches it.
function StepColumn({ title, steps, accent = false }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Card className="p-6 sm:p-9">
      <h3 className={cn('font-display text-2xl font-extrabold', accent ? 'text-brand-orange-dark dark:text-brand-orange-light' : 'text-foreground')}>
        {title}
      </h3>
      <ol ref={ref} className="relative space-y-8">
        <span aria-hidden="true" className="absolute top-5 bottom-5 left-[21px] w-0.5 bg-border" />
        <motion.span
          aria-hidden="true"
          className={cn('absolute top-5 bottom-5 left-[21px] w-0.5 origin-top', accent ? 'bg-brand-orange' : 'bg-brand-navy dark:bg-foreground')}
          style={{ scaleY: reduce ? 1 : fill }}
        />
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            className="relative flex items-start gap-4"
            initial={reduce ? false : { opacity: 0.35, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={ENTER}
          >
            <motion.span
              aria-hidden="true"
              className={cn(
                'relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full font-display text-base font-extrabold text-white ring-4 ring-background',
                accent ? 'bg-brand-orange-dark' : 'bg-brand-navy',
              )}
              initial={reduce ? false : { scale: 0.6 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            >
              {index + 1}
            </motion.span>
            <div className="space-y-1 pt-1">
              <p className="font-display text-lg font-bold text-foreground">{step.title}</p>
              <p className="text-base leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </Card>
  )
}

export function HowItWorksSection({ copy }) {
  const { howItWorks } = copy

  return (
    <section id="how" aria-labelledby="how-it-works-heading" className="scroll-mt-20 py-10 sm:py-14">
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 id="how-it-works-heading" className="headline-lg font-display text-foreground">{howItWorks.heading}</h2>
          <p className="text-base leading-relaxed text-muted-foreground">{howItWorks.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <StepColumn title={howItWorks.supplierTitle} steps={howItWorks.supplierSteps} accent />
          <StepColumn title={howItWorks.customerTitle} steps={howItWorks.customerSteps} />
        </div>
      </div>
    </section>
  )
}
