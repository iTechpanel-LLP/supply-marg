'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'

// A pane of glass. `night` is for panes that sit on navy or orange.
export function Glass({ as: Tag = 'div', night = false, className, ...props }) {
  return <Tag className={cn('glass', night && 'glass-night', className)} {...props} />
}

// Mounted once for the whole site: the background light, and the highlight that follows the pointer.
export function GlassRoot() {
  useEffect(() => {
    const move = (event) => {
      if (event.pointerType !== 'mouse') return // no hover on touch, so nothing to follow
      // Every pane under the pointer, so a card around a glass button is not left stale.
      let pane = event.target.closest?.('.glass')
      while (pane) {
        const box = pane.getBoundingClientRect()
        pane.style.setProperty('--mx', `${event.clientX - box.left}px`)
        pane.style.setProperty('--my', `${event.clientY - box.top}px`)
        pane = pane.parentElement?.closest('.glass')
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return <div className="ambient" aria-hidden="true" />
}
