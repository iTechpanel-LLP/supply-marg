import { useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { HeroScene } from '@/components/landing/HeroScene'
import { PhoneFrame } from '@/components/landing/PhoneFrame'
import { Button } from '@/components/ui/button'
import { screenAlt } from '@/lib/screens'

const PHONE = 'w-[min(58vw,19rem,36dvh)]'
const EASE = [0.16, 1, 0.3, 1]

export function HeroSection({ copy }) {
  const { hero, screens } = copy
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const motionLabel = paused ? hero.playMotion : hero.pauseMotion
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const spring = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 })
  // "Pause motion" also holds the scroll-driven movement where it is.
  const p = useMotionValue(0)
  useMotionValueEvent(spring, 'change', (value) => {
    if (!paused) p.set(value)
  })
  const toggleMotion = () => {
    document.documentElement.dataset.motion = paused ? 'on' : 'off'
    setPaused(!paused)
    if (paused) p.set(spring.get())
  }

  const copyOpacity = useTransform(p, [0, 0.45], [1, 0])
  const copyY = useTransform(p, [0, 0.45], [0, -90])
  const stackY = useTransform(p, [0, 1], ['0dvh', '-38dvh'])
  const stackScale = useTransform(p, [0, 1], [0.9, 1.06])
  const leftX = useTransform(p, [0, 1], ['0%', '-108%'])
  const rightX = useTransform(p, [0, 1], ['0%', '108%'])
  const leftTurn = useTransform(p, [0, 1], [0, 24])
  const rightTurn = useTransform(p, [0, 1], [0, -24])

  const enter = (delay) =>
    reduce ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } }

  return (
    <section ref={ref} id="hero" data-own aria-labelledby="hero-heading" className="bg-night relative -mt-16 h-[230dvh] text-white sm:-mt-[72px]">
      <div className="pin-screen flex flex-col items-center">
        <HeroScene />
        {!reduce && (
          <button
            type="button"
            onClick={toggleMotion}
            aria-label={motionLabel}
            title={motionLabel}
            className="absolute right-3 bottom-3 z-30 flex size-11 cursor-pointer items-center justify-center glass glass-night rounded-full text-white focus-visible:ring-2 focus-visible:ring-white"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        )}

        <motion.div
          className="page-container relative flex flex-col items-center pt-8 text-center sm:pt-12"
          style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}
        >
          <motion.p {...enter(0)} className="text-base font-semibold text-brand-orange-light sm:text-xl">
            {hero.badge}
          </motion.p>
          <h1 id="hero-heading" className="headline-xl mt-3 max-w-5xl font-display" aria-label={hero.title}>
            {hero.title.split(' ').map((word, index) => (
              <motion.span key={`${word}-${index}`} aria-hidden="true" className="inline-block pr-[0.22em]" {...enter(0.1 + index * 0.07)}>
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p {...enter(0.55)} className="mt-4 hidden max-w-2xl text-lg leading-relaxed text-white/75 sm:block">
            {hero.subtitle}
          </motion.p>
          <motion.div {...enter(0.65)} className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="min-h-11 bg-brand-orange-dark text-white shadow-lg shadow-brand-orange/40 hover:bg-brand-orange">
              <a href="#pricing">{hero.primaryCta}</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="glass glass-night min-h-11 text-white hover:text-white">
              <a href="#for-customers">{hero.secondaryCta}</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* The phones start low, then rise to the centre and fan out as the headline leaves. */}
        <motion.div className="relative mt-8 flex w-full justify-center [perspective:1400px]" style={reduce ? undefined : { y: stackY, scale: stackScale }}>
          <motion.div className={`absolute top-[8%] ${PHONE}`} style={reduce ? { x: '-70%', scale: 0.9 } : { x: leftX, rotateY: leftTurn, scale: 0.9 }}>
            <PhoneFrame src="/images/app/products.jpg" alt={screenAlt(screens, 'products')} eager />
          </motion.div>
          <motion.div className={`absolute top-[8%] ${PHONE}`} style={reduce ? { x: '70%', scale: 0.9 } : { x: rightX, rotateY: rightTurn, scale: 0.9 }}>
            <PhoneFrame src="/images/app/c-home.jpg" alt={screens.customer.items[0].title} eager />
          </motion.div>
          <PhoneFrame src="/images/app/home.jpg" alt={screenAlt(screens, 'home')} className={`relative ${PHONE}`} eager />
        </motion.div>
      </div>
    </section>
  )
}
