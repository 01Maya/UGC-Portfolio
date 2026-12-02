'use client'

import { useEffect } from 'react'
import { hasFinePointer, prefersReducedMotion } from '@/lib/utils'

/** Sparkles and dots drift down from the cursor as it moves (fine pointers only). */
export default function MouseTail() {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return
    let lastX = 0
    let lastY = 0
    let count = 0

    const onMove = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 36) return
      lastX = e.clientX
      lastY = e.clientY

      const dot = count++ % 2 === 1
      const spark = document.createElement('i')
      spark.className = `spk${dot ? ' d' : ''}`
      document.body.appendChild(spark)

      const offset = dot ? 3 : 7
      const x = e.clientX - offset + (Math.random() - 0.5) * 16
      const y = e.clientY - offset
      spark.animate(
        [
          { transform: `translate(${x}px,${y}px) scale(.3) rotate(0)`, opacity: dot ? 0.5 : 1 },
          { transform: `translate(${x}px,${y + 36}px) scale(1) rotate(160deg)`, opacity: 0 },
        ],
        { duration: 800, easing: 'ease-out' },
      ).onfinish = () => spark.remove()
    }

    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <style jsx global>{`
      .spk {
        position: fixed;
        left: 0;
        top: 0;
        z-index: 60;
        width: 14px;
        height: 14px;
        pointer-events: none;
        background: var(--lav);
        clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
      }
      .spk.d {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--ink);
        clip-path: none;
        opacity: 0.5;
      }
    `}</style>
  )
}
