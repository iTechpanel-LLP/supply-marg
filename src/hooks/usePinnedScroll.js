import { useEffect, useRef, useState } from 'react'
import { useScroll } from 'motion/react'

// Progress (0 to 1) through a section whose screen is pinned under the header, and a way to jump to a point in it.
export function usePinnedScroll() {
  const ref = useRef(null)
  // Start and end come from the pinned screen itself, so header and safe-area sizes are included.
  const [offset, setOffset] = useState(['start start', 'end end'])
  useEffect(() => {
    const measure = () => {
      const pin = ref.current?.firstElementChild
      if (!pin) return
      const top = Math.round(parseFloat(getComputedStyle(pin).top) || 0)
      const next = [`start ${top}px`, `end ${top + pin.offsetHeight}px`]
      setOffset((current) => (current.join() === next.join() ? current : next))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset })

  const scrollToProgress = (fraction) => {
    const section = ref.current
    const pin = section.firstElementChild
    const start = section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: start + fraction * (section.offsetHeight - pin.offsetHeight), behavior: calm ? 'auto' : 'smooth' })
  }

  return { ref, progress: scrollYProgress, scrollToProgress }
}
