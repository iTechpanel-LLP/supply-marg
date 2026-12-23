import { useEffect } from 'react'
import { animate, inView } from 'motion'
import { ENTER } from '@/lib/motion'

// Fades section headings up as they arrive. Nothing is hidden ahead of time, so a section can never
// stay blank if the animation does not run. Off for people who ask for reduced motion.
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const targets = [...document.querySelectorAll('main section:not([data-own]) h2')].map((h2) => h2.parentElement).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    )
    const stops = targets.map((el) =>
      inView(
        el,
        () => {
          animate(el, { opacity: [0, 1], y: [48, 0] }, ENTER)
        },
        { margin: '0px' },
      ),
    )

    return () => {
      for (const stop of stops) stop()
    }
  }, [])
}
