'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { hasFinePointer, prefersReducedMotion } from '@/lib/utils'

/** "Watch reel" label that trails the cursor (eased) while it hovers the target element. */
export default function CursorTip({ targetRef }: { targetRef: RefObject<HTMLElement | null> }) {
  const tipRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = targetRef.current
    const tip = tipRef.current
    if (!target || !tip || !hasFinePointer() || prefersReducedMotion()) return

    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let running = false
    let raf = 0

    const loop = () => {
      cx += (tx - cx) * 0.18
      cy += (ty - cy) * 0.18
      tip.style.translate = `${cx + 16}px ${cy + 16}px`
      if (running) raf = requestAnimationFrame(loop)
    }
    const enter = (e: PointerEvent) => {
      tx = cx = e.clientX
      ty = cy = e.clientY
      tip.classList.add('on')
      if (!running) {
        running = true
        loop()
      }
    }
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
    }
    const leave = () => {
      tip.classList.remove('on')
      running = false
    }

    target.addEventListener('pointerenter', enter)
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerleave', leave)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      target.removeEventListener('pointerenter', enter)
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerleave', leave)
    }
  }, [targetRef])

  return (
    <>
      <div ref={tipRef} className="tip">
        Watch reel
      </div>
      <style jsx global>{`
        .tip {
          position: fixed;
          left: 0;
          top: 0;
          z-index: 70;
          padding: 12px 18px;
          border-radius: 999px;
          background: var(--lav);
          color: var(--ink);
          font: 800 0.875rem var(--sans);
          pointer-events: none;
          opacity: 0;
          scale: 0.6;
          transition: opacity 0.2s, scale 0.2s;
        }
        .tip.on {
          opacity: 1;
          scale: 1;
        }
      `}</style>
    </>
  )
}
