import { useState } from 'react'
import { motion, useMotionValueEvent, useTransform } from 'motion/react'
import { PhoneStack } from '@/components/landing/PhoneStack'
import { usePinnedScroll } from '@/hooks/usePinnedScroll'
import { ENTER } from '@/lib/motion'

const src = (id) => `/images/app/${id}.jpg`

// How far scrolling has got through one step.
function StepBar({ progress, index, count }) {
  const scaleX = useTransform(progress, (p) => Math.max(0, Math.min(1, p * count - index)))
  return (
    <span className="mt-4 block h-1 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
      <motion.span className="block h-full origin-left rounded-full bg-brand-orange" style={{ scaleX }} />
    </span>
  )
}

// Pinned story: the steps on one side, the phone on the other, both driven by scroll.
function Story({ group, tourLink }) {
  const [active, setActive] = useState(0)
  const { items } = group
  const count = items.length
  const { ref, progress, scrollToProgress } = usePinnedScroll()
  useMotionValueEvent(progress, 'change', (p) => setActive(Math.max(0, Math.min(count - 1, Math.floor(p * count)))))

  return (
    <div ref={ref} id="screens" className="bg-night relative text-white" style={{ height: `${count * 35 + 100}svh` }}>
      <div className="pin-screen">
        <div className="page-container grid h-full grid-rows-[auto_1fr] items-center gap-4 py-5 landscape:grid-cols-[1.1fr_1fr] landscape:grid-rows-1 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-1 lg:gap-16">
          <div>
            <h2 className="text-base font-semibold text-brand-orange-light sm:text-xl">{group.heading}</h2>
            <ol className="mt-3 max-w-xl lg:mt-5">
              {items.map((item, index) => {
                const current = index === active
                return (
                  <li key={item.id} className={current ? '' : 'hidden lg:block'}>
                    <button
                      type="button"
                      onClick={() => scrollToProgress((index + 0.5) / count)}
                      aria-current={current ? 'step' : undefined}
                      className={`w-full cursor-pointer rounded-3xl text-left transition-[background-color,padding,color] duration-500 ease-glass focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none motion-reduce:transition-none ${
                        current ? 'glass glass-night p-4 sm:p-6' : 'px-6 py-2 text-white/75 hover:text-white'
                      }`}
                    >
                      <span className={`block font-display font-bold tracking-tight ${current ? 'text-2xl sm:text-4xl [@media(max-height:500px)]:text-xl' : 'text-lg'}`}>{item.title}</span>
                      {current && (
                        <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={ENTER} className="block">
                          <span className="mt-2 block text-base leading-relaxed text-white/75 sm:text-lg">{item.description}</span>
                          <StepBar progress={progress} index={index} count={count} />
                        </motion.span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ol>
            <a href="/app" className="mt-3 inline-flex min-h-11 items-center px-6 text-sm font-semibold text-brand-orange-light underline-offset-4 hover:underline sm:text-base lg:mt-4">
              {tourLink}
            </a>
          </div>

          <div className="relative flex h-full min-h-0 items-start justify-center landscape:items-center lg:items-center">
            <div className="absolute size-[min(34rem,90%)] rounded-full bg-brand-orange/25 blur-3xl" aria-hidden="true" />
            <div className="relative w-[min(20rem,70vw,24dvh)] landscape:w-[min(21rem,calc((100dvh-9rem)*0.47))] lg:w-[min(21rem,calc((100dvh-9rem)*0.47))]">
              <PhoneStack active={active} screens={items.map((item) => ({ src: src(item.id), alt: `${item.title}. ${item.description}` }))} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ScreensSection({ copy }) {
  const { screens } = copy

  return (
    <section data-own aria-label={screens.heading}>
      <Story group={screens} tourLink={screens.tourLink} />
    </section>
  )
}
