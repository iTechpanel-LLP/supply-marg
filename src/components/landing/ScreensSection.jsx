import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { PhoneFrame } from '@/components/landing/PhoneFrame'
import { PhoneStack } from '@/components/landing/PhoneStack'
import { usePinnedScroll } from '@/hooks/usePinnedScroll'
import { ENTER } from '@/lib/motion'

const src = (id) => `/images/app/${id}.jpg`
const plain = (title) => title.replace(/^\d+\.\s*/, '')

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
    <div ref={ref} id="screens" className="bg-night relative text-white" style={{ height: `${count * 50 + 100}svh` }}>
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
                        current ? 'glass glass-night p-4 sm:p-6' : 'px-6 py-2 text-white/55 hover:text-white'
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

// Still moments before and after the sideways travel, so the first and last screen can be read.
const HOLD = 160

// Pinned gallery: while the screen is pinned, 1px of scroll moves the screens 1px sideways.
// No spring here: the track must stop exactly when the scroll does.
function Gallery({ group }) {
  const [{ start, overflow }, setTrack] = useState({ start: 0, overflow: 0 })
  const ref = useRef(null)
  const { scrollY } = useScroll()
  const x = useTransform(scrollY, (y) => -Math.min(overflow, Math.max(0, y - start - HOLD)))

  useEffect(() => {
    const section = ref.current
    const pin = section.firstElementChild
    const track = section.querySelector('ul')
    const measure = () => {
      const next = {
        start: Math.round(section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top)),
        overflow: Math.max(0, track.scrollWidth - track.clientWidth),
      }
      setTrack((now) => (now.start === next.start && now.overflow === next.overflow ? now : next))
    }
    // The body changes height when content above loads, which moves where this section starts.
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    observer.observe(track)
    return () => observer.disconnect()
  }, [group])

  return (
    <div
      ref={ref}
      id="getting-started"
      className="bg-dawn relative"
      style={{ height: `calc(100dvh - var(--header-h) - var(--cta-h) + ${overflow + HOLD * 2}px)` }}
    >
      <div className="pin-screen flex flex-col justify-center gap-6">
        <div className="page-container text-center">
          <h2 className="headline-lg font-display">{group.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-lg">{group.subtitle}</p>
        </div>
        <motion.ul className="flex gap-6 px-[max(1rem,calc((100vw-80rem)/2))]" style={{ x }}>
          {group.items.map((item) => (
            <li key={item.id} className="w-[min(16rem,66vw,27dvh)] shrink-0">
              <PhoneFrame src={src(item.id)} alt={`${item.title}. ${item.description}`} />
              <h3 className="mt-4 text-center font-display text-sm font-semibold sm:text-base">{plain(item.title)}</h3>
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}

export function ScreensSection({ copy }) {
  const { screens } = copy

  return (
    <section data-own aria-label={screens.heading}>
      <Gallery group={screens.start} />
      <Story group={screens} tourLink={screens.tourLink} />
    </section>
  )
}
