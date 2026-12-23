import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { PhoneFrame } from '@/components/landing/PhoneFrame'
import { usePinnedScroll } from '@/hooks/usePinnedScroll'
import { ENTER } from '@/lib/motion'

const PHONE = 'w-[min(16rem,54vw,25dvh)]'
const SHOWN = ['c-home', 'c-deliveries', 'c-billing']
const START = 0.04
const END = 0.96

// Holds on each screen for a while, then glides to the next.
function settle(value) {
  const step = Math.floor(value)
  const t = Math.max(0, Math.min(1, (value - step - 0.2) / 0.6))
  return step + t * t * (3 - 2 * t)
}

function CoverPhone({ item, index, position, onSelect, flat }) {
  const offset = useTransform(position, (value) => index - value)
  const x = useTransform(offset, (o) => `${o * 84}%`)
  const y = useTransform(offset, (o) => `${Math.min(Math.abs(o), 3) * 4}%`)
  const rotateY = useTransform(offset, (o) => (flat ? 0 : Math.max(-2, Math.min(2, o)) * -16))
  const scale = useTransform(offset, (o) => 1 - Math.min(Math.abs(o), 3) * 0.14)
  // Side phones are dimmed, not made see-through, so they never show each other through.
  const filter = useTransform(offset, (o) => `brightness(${1 - Math.min(Math.abs(o), 2) * 0.28})`)
  const opacity = useTransform(offset, (o) => Math.max(0, Math.min(1, 3 - Math.abs(o))))
  // A phone that has faded out also leaves the tab order.
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'))
  const zIndex = useTransform(offset, (o) => 30 - Math.round(Math.abs(o) * 4))

  return (
    <motion.div className={`absolute cursor-pointer ${PHONE}`} style={{ x, y, rotateY, scale, filter, opacity, visibility, zIndex }}
      role="button"
      tabIndex={0}
      aria-label={item.title}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onSelect()
      }}
    >
      <PhoneFrame src={`/images/app/${item.id}.jpg`} alt={`${item.title}. ${item.description}`} />
    </motion.div>
  )
}

// Customer screens on an arc that turns as you scroll. The tabs below jump to any screen.
export function CustomerSection({ copy, language }) {
  const group = copy.screens.customer
  const items = group.items.filter((item) => SHOWN.includes(item.id))
  const last = items.length - 1
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const { ref, progress, scrollToProgress } = usePinnedScroll()
  const raw = useTransform(progress, [START, END], [0, last])
  const spring = useSpring(useTransform(raw, settle), { stiffness: 220, damping: 34, mass: 0.6 })
  // Reduced motion: change screens in one step instead of sliding them.
  const stepped = useTransform(raw, Math.round)
  const position = reduce ? stepped : spring
  useMotionValueEvent(position, 'change', (value) => setActive(Math.max(0, Math.min(last, Math.round(value)))))
  const goTo = (index) => scrollToProgress(START + (index / last) * (END - START))

  return (
    <section ref={ref} id="for-customers" data-own aria-labelledby="customer-heading" className="bg-sunrise relative text-white" style={{ height: `${items.length * 35 + 100}svh` }}>
      <div className="pin-screen flex flex-col items-center justify-center gap-3 text-center sm:gap-4">
        <div className="page-container">
          <h2 id="customer-heading" className="headline-lg font-display">{group.heading}</h2>
          <p className="mx-auto mt-2 hidden max-w-2xl text-lg text-white sm:block">{group.subtitle}</p>
        </div>

        <div className="relative flex w-full items-center justify-center [perspective:1600px]" style={{ height: 'min(33rem, 116vw, 53dvh)' }}>
          <div className="absolute size-[min(30rem,80vw)] rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
          {items.map((item, index) => (
            <CoverPhone key={item.id} item={item} index={index} position={position} flat={reduce} onSelect={() => goTo(index)} />
          ))}
        </div>

        <div className="page-container flex min-h-16 flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p key={items[active].id} initial={{ opacity: 0, y: reduce ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -14 }} transition={{ ...ENTER, duration: 0.25 }} className="max-w-xl text-sm sm:text-lg">
              {items[active].description}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="glass glass-night flex max-w-[calc(100%-2rem)] flex-wrap justify-center gap-1 rounded-3xl p-1.5">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              aria-current={index === active ? 'step' : undefined}
              aria-label={item.title}
              className={`relative flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-full px-2 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none lg:px-4 transition-colors duration-300 ease-glass ${index === active ? 'lg:bg-white' : 'lg:hover:bg-white/15'}`}
            >
              <span className={`hidden lg:inline ${index === active ? 'text-brand-navy' : 'text-white'}`}>{item.title}</span>
              <span className={`relative h-2 rounded-full transition-[width,background-color] duration-500 ease-glass lg:hidden ${index === active ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} aria-hidden="true" />
            </button>
          ))}
        </div>
        <a href={language === 'hi' ? '/app?lang=hi' : '/app'} className="inline-flex min-h-9 items-center text-sm font-semibold text-white underline underline-offset-4">
          {copy.screens.tourLink}
        </a>
      </div>
    </section>
  )
}
