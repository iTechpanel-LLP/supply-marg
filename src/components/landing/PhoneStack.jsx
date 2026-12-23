import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { PHONE_SIZES } from '@/lib/screens'

const SPRING = { type: 'spring', stiffness: 260, damping: 32 }

// One phone whose screens push in and out like pages in the app, and that leans towards the pointer.
export function PhoneStack({ screens, active }) {
  const reduce = useReducedMotion()
  const tiltX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const tiltY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })

  const lean = (event) => {
    if (reduce) return
    const box = event.currentTarget.getBoundingClientRect()
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 14)
    tiltX.set(((event.clientY - box.top) / box.height - 0.5) * -10)
  }
  const rest = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <div className="[perspective:1200px]" onPointerMove={lean} onPointerLeave={rest}>
      <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="rounded-[2rem] border border-white/20 bg-neutral-950 p-1.5 shadow-2xl shadow-black/50">
        <div className="relative aspect-[540/1144] overflow-hidden rounded-[1.65rem] bg-white">
          {screens.map((screen, index) => (
            <motion.div
              key={screen.src}
              aria-hidden={index !== active}
              className="absolute inset-0"
              initial={false}
              animate={{ x: index === active ? '0%' : index < active ? '-28%' : '100%', opacity: index < active ? 0 : 1 }}
              transition={reduce ? { duration: 0 } : SPRING}
              style={{ zIndex: index }}
            >
              <Image src={screen.src} alt={screen.alt ? `Supply Marg app: ${screen.alt}` : ''} fill sizes={PHONE_SIZES} className="object-cover" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
