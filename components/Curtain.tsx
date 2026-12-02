'use client'

import { useEffect, useState } from 'react'

/** Intro: two colour panels wipe up to reveal the page, then the layer is removed. */
export default function Curtain() {
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setGone(true), 1900)
    return () => window.clearTimeout(id)
  }, [])

  if (gone) return null

  return (
    <>
      <div className="curtain" aria-hidden="true">
        <i className="c1" />
        <i className="c2">Daisy Belle</i>
      </div>
      <style jsx global>{`
        .curtain {
          position: fixed;
          inset: 0;
          z-index: 200;
          pointer-events: none;
        }
        .curtain i {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          animation: cur 0.95s cubic-bezier(0.77, 0, 0.18, 1) both;
        }
        .curtain .c1 {
          background: var(--lav);
          animation-delay: 0.6s;
        }
        .curtain .c2 {
          background: var(--pink);
          animation-delay: 0.4s;
          font: 800 clamp(2rem, 9vw, 5rem) / 1 var(--sans);
          letter-spacing: -0.035em;
          color: var(--ink);
          font-style: normal;
        }
        @keyframes cur {
          to {
            translate: 0 -101%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .curtain {
            display: none;
          }
        }
      `}</style>
    </>
  )
}
