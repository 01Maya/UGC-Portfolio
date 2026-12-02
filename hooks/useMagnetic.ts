'use client'

import { useEffect, useState } from 'react'
import { hasFinePointer, prefersReducedMotion } from '@/lib/utils'

/** Returns a ref callback; the element gently follows the pointer while hovered. */
export function useMagnetic(enabled: boolean) {
  const [el, setEl] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (!enabled || !el || !hasFinePointer() || prefersReducedMotion()) return
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * 0.3
      const y = (e.clientY - (r.top + r.height / 2)) * 0.3
      el.style.translate = `${x}px ${y}px`
    }
    const onLeave = () => {
      el.style.translate = '0 0'
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, el])

  return setEl
}
