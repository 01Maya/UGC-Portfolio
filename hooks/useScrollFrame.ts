'use client'

import { useEffect, useRef } from 'react'

/**
 * Runs `callback` on mount, on resize, and once per animation frame while scrolling.
 * The latest callback is always used, so it can safely close over state.
 */
export function useScrollFrame(callback: () => void) {
  const latest = useRef(callback)

  useEffect(() => {
    latest.current = callback
  })

  useEffect(() => {
    let ticking = false
    const run = () => latest.current()
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        run()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', run)
    run()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', run)
    }
  }, [])
}
