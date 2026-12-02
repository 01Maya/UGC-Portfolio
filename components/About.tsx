'use client'

import { useEffect, useRef } from 'react'
import Heading from './ui/Heading'
import Photo from './ui/Photo'
import Reveal from './ui/Reveal'
import { useScrollFrame } from '@/hooks/useScrollFrame'
import { clamp, hasFinePointer, prefersReducedMotion } from '@/lib/utils'

const STATEMENT =
  'I turn everyday products into 20-second stories: real hands, real light, real reactions. Shot, edited and delivered in 3 days.'
const FACTS = ['Based in Lisbon', 'Vertical 9:16 + 4:5', 'Raw clips included', 'Whitelisting ready']

export default function About() {
  const wrap = useRef<HTMLDivElement>(null)
  const polaroid = useRef<HTMLElement>(null)
  const statement = useRef<HTMLParagraphElement>(null)
  const words = useRef<HTMLSpanElement[]>([])

  // the statement fills in word by word as it scrolls through the viewport
  useScrollFrame(() => {
    const el = statement.current
    if (!el) return
    if (prefersReducedMotion()) {
      words.current.forEach((w) => (w.style.opacity = '1'))
      return
    }
    const box = el.getBoundingClientRect()
    const progress = clamp(
      (window.innerHeight * 0.85 - box.top) / (window.innerHeight * 0.5 + box.height),
      0,
      1,
    )
    const n = words.current.length
    words.current.forEach((w, i) => {
      w.style.opacity = String(0.25 + 0.75 * clamp(progress * n * 1.1 - i, 0, 1))
    })
  })

  // the polaroid tilts toward the cursor with eased motion
  useEffect(() => {
    const area = wrap.current
    const pol = polaroid.current
    if (!area || !pol || !hasFinePointer() || prefersReducedMotion()) return
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let raf = 0

    const tick = () => {
      cx += (tx - cx) * 0.12
      cy += (ty - cy) * 0.12
      pol.style.setProperty('--rx', `${cx.toFixed(2)}deg`)
      pol.style.setProperty('--ry', `${cy.toFixed(2)}deg`)
      raf = Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02 ? requestAnimationFrame(tick) : 0
    }
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      const r = pol.getBoundingClientRect()
      ty = clamp(((e.clientX - (r.left + r.width / 2)) / r.width) * 12, -10, 10)
      tx = clamp((-(e.clientY - (r.top + r.height / 2)) / r.height) * 12, -10, 10)
      run()
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      run()
    }
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const wordList = STATEMENT.split(' ')

  return (
    <section className="sheet tone-pink" id="about">
      <div className="split mid" ref={wrap}>
        <figure className="pol" ref={polaroid}>
          <div className="pic">
            <Photo src="/images/about-daisy.jpg" alt="Illustrated portrait of Daisy" />
          </div>
          <figcaption>hi, it’s me!</figcaption>
        </figure>

        <div>
          <Heading>About me</Heading>
          <p className="say" ref={statement}>
            {wordList.map((word, i) => (
              <span key={i}>
                <span
                  className="w"
                  ref={(el) => {
                    if (el) words.current[i] = el
                  }}
                >
                  {word}
                </span>
                {i < wordList.length - 1 && ' '}
              </span>
            ))}
          </p>
          <ul className="facts">
            {FACTS.map((fact, i) => (
              <Reveal as="li" key={fact} index={(i + 3) % 4}>
                {fact}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <style jsx global>{`
        .pol {
          margin: 0 auto;
          width: 100%;
          max-width: 380px;
          padding: 16px 16px 56px;
          border-radius: 12px;
          background: var(--cream);
          color: var(--text);
          transform: perspective(900px) rotate(-4deg) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          box-shadow: 0 0 0 2px var(--ink), 8px 8px 0 var(--ink);
          transition: scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s;
        }
        .pol .pic {
          position: relative;
          overflow: hidden;
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          border-radius: 6px;
          background: var(--lav);
          color: var(--ink);
          font: 900 clamp(5rem, 20vw, 7rem) var(--sans);
        }
        .pol .ph {
          position: absolute;
          inset: 0;
          border-radius: 6px;
          --pr: 6px;
        }
        .pol figcaption {
          margin-top: 16px;
          text-align: center;
          font-family: var(--serif);
          font-style: italic;
          font-weight: 500;
          letter-spacing: 0;
          font-size: 1.75rem;
        }

        .say {
          margin: 24px 0 0;
          font: 800 clamp(1.5rem, 3.2vw, 2.25rem) / 1.25 var(--sans);
        }
        .say .w {
          opacity: 0.5;
          transition: opacity 0.15s;
        }

        .facts {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 32px 0 0;
          padding: 0;
          list-style: none;
        }
        .facts li {
          padding: 10px 18px;
          border-radius: 999px;
          background: var(--cream);
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.01em;
        }

        @media (hover: hover) and (pointer: fine) {
          .pol:hover {
            scale: 1.03;
            box-shadow: 0 0 0 2px var(--ink), 11px 11px 0 var(--ink);
          }
        }
      `}</style>
    </section>
  )
}
