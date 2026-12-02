'use client'

import { useRef } from 'react'
import { useScrollFrame } from '@/hooks/useScrollFrame'
import { clamp } from '@/lib/utils'

/** Thin lilac bar across the top showing how far down the page you are. */
export default function ScrollProgress() {
  const bar = useRef<HTMLElement>(null)

  useScrollFrame(() => {
    if (!bar.current) return
    const max = document.documentElement.scrollHeight - window.innerHeight
    bar.current.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`
  })

  return (
    <>
      <i ref={bar} className="sp" aria-hidden="true" />
      <style jsx global>{`
        .sp {
          position: fixed;
          left: 0;
          top: 0;
          right: 0;
          height: 3px;
          z-index: 90;
          background: var(--lav);
          transform: scaleX(0);
          transform-origin: 0 50%;
          pointer-events: none;
        }
      `}</style>
    </>
  )
}
