import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { HeroScene } from '@/components/landing/HeroScene'
import { PhoneFrame } from '@/components/landing/PhoneFrame'
import { Button } from '@/components/ui/button'
import { screenAlt } from '@/lib/screens'

const PHONE = 'w-[min(58vw,19rem,36dvh)]'

export function HeroSection({ copy }) {
  const { hero, screens } = copy
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const motionLabel = paused ? hero.playMotion : hero.pauseMotion
  const toggleMotion = () => {
    document.documentElement.dataset.motion = paused ? 'on' : 'off'
    setPaused(!paused)
  }

  // CSS, not JavaScript, so the text shows before the app has loaded.
  const enter = (delay) => ({ style: { animationDelay: `${delay}s` } })

  return (
    <section id="hero" data-own aria-labelledby="hero-heading" className="bg-night relative -mt-16 overflow-hidden pt-16 text-white sm:-mt-[72px] sm:pt-[72px]">
      <div className="flex flex-col items-center">
        <HeroScene />
        {!reduce && (
          <button
            type="button"
            onClick={toggleMotion}
            aria-label={motionLabel}
            title={motionLabel}
            className="absolute right-3 bottom-3 z-30 hidden md:flex size-11 cursor-pointer items-center justify-center glass glass-night rounded-full text-white focus-visible:ring-2 focus-visible:ring-white"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        )}

        <div className="page-container relative flex flex-col items-center pt-8 text-center sm:pt-12">
          <p {...enter(0)} className="rise text-base font-semibold text-brand-orange-light sm:text-xl">
            {hero.badge}
          </p>
          <h1 id="hero-heading" className="headline-xl mt-3 max-w-5xl font-display" aria-label={hero.title}>
            {hero.title.split(' ').flatMap((word, index) => [
              <span key={`${word}-${index}`} aria-hidden="true" className="rise inline-block" {...enter(index * 0.04)}>
                {word}
              </span>,
              ' ', // a real space, so search engines and screen readers get separate words
            ])}
          </h1>
          <p {...enter(0.3)} className="rise mt-4 hidden max-w-2xl text-lg leading-relaxed text-white/75 sm:[@media(min-height:501px)]:block">
            {hero.subtitle}
          </p>
          <div {...enter(0.35)} className="rise mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="min-h-11 bg-brand-orange-dark text-white shadow-lg shadow-brand-orange/40 hover:bg-brand-orange">
              <a href="#contact">{hero.primaryCta}</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="glass glass-night min-h-11 text-white hover:text-white">
              <a href="#for-customers">{hero.secondaryCta}</a>
            </Button>
          </div>
          <p {...enter(0.4)} className="rise mt-4 text-sm font-medium text-white/80">
            {hero.trustLine}
          </p>
        </div>

        {/* The phones run off the bottom edge of the section. */}
        <div className="relative mt-8 flex h-56 w-full justify-center sm:h-80">
          <div className={`absolute top-[8%] -translate-x-[70%] scale-90 ${PHONE}`}>
            <PhoneFrame src="/images/app/products.jpg" alt={screenAlt(screens, 'products')} eager />
          </div>
          <div className={`absolute top-[8%] translate-x-[70%] scale-90 ${PHONE}`}>
            <PhoneFrame src="/images/app/c-home.jpg" alt={screens.customer.items[0].title} eager />
          </div>
          <PhoneFrame src="/images/app/home.jpg" alt={screenAlt(screens, 'home')} className={`relative self-start ${PHONE}`} eager main />
        </div>
      </div>
    </section>
  )
}
