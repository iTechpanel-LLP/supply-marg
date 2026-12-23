import { useRef } from 'react'
import { useScroll } from 'motion/react'

// Progress (0 to 1) through a section whose screen is pinned under the header, and a way to jump to a point in it.
export function usePinnedScroll() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 72px', 'end end'] })

  const scrollToProgress = (fraction) => {
    const section = ref.current
    const pin = section.firstElementChild
    const start = section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: start + fraction * (section.offsetHeight - pin.offsetHeight), behavior: calm ? 'auto' : 'smooth' })
  }

  return { ref, progress: scrollYProgress, scrollToProgress }
}
