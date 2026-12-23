import { motion, useScroll } from 'motion/react'

// Reading progress in the logo colours.
export function ScrollBar() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-brand-navy-light via-brand-orange to-brand-orange-light"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
