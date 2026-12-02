'use client'

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/utils'

type Options = {
  threshold?: number
  rootMargin?: string
  /** Observe the element itself, or its parent (useful when the element is clipped away). */
  observe?: 'self' | 'parent'
}

/** Flips to `true` (once) when the element scrolls into view. Resolves immediately for reduced motion. */
export function useInView<T extends HTMLElement>({
  threshold = 0.2,
  rootMargin = '0px 0px -6% 0px',
  observe = 'self',
}: Options = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const target = observe === 'parent' ? el.parentElement ?? el : el
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    io.observe(target)
    return () => io.disconnect()
  }, [threshold, rootMargin, observe])

  return [ref, inView] as const
}
