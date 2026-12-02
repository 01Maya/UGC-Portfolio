'use client'

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import Button from './ui/Button'
import Photo from './ui/Photo'
import { useInView } from '@/hooks/useInView'
import { clamp, cssVars, hasFinePointer, prefersReducedMotion } from '@/lib/utils'

const NAME = 'Daisy Belle'

const FAN = [
  { cls: 'f1', label: 'Skincare', brand: 'Glow Lab', image: '/images/glow-lab.jpg' },
  { cls: 'f2', label: 'Food', brand: 'Oat & Co', image: '/images/oat-co.jpg' },
  { cls: 'f3', label: 'Fashion', brand: 'Fernwear', image: '/images/fernwear.jpg' },
]

const STICKERS = [
  { cls: 's1', tone: 'lav', rotate: '-8deg', text: 'Open for brand deals' },
  { cls: 's2', tone: 'pink', rotate: '6deg', text: '3 day delivery' },
]

/** "Daisy Belle" drops in letter by letter; letters bounce away from the cursor. */
function Title() {
  const h1 = useRef<HTMLHeadingElement>(null)
  const letters = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return
    const onMove = (e: PointerEvent) => {
      const heading = h1.current
      if (!heading || e.clientY > heading.getBoundingClientRect().bottom + 200) return
      letters.current.forEach((s) => {
        const r = s.getBoundingClientRect()
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
        const k = clamp(1 - d / 220, 0, 1)
        s.style.translate = `0 ${-k * 24}px`
        s.style.scale = String(1 + k * 0.1)
      })
    }
    document.addEventListener('pointermove', onMove)
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  let index = 0
  return (
    <h1 ref={h1} aria-label={NAME}>
      {NAME.split(' ').map((word) => (
        <span key={word} className="wd" aria-hidden="true">
          {[...word].map((char) => {
            const i = index++
            return (
              <span
                key={i}
                ref={(el) => {
                  if (el) letters.current[i] = el
                }}
                style={cssVars({ '--i': i })}
              >
                {char}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

/** Lilac highlighter that sweeps across its text once visible. */
function Highlight({ children }: { children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.3 })
  return (
    <mark ref={ref} className={inView ? 'in' : undefined}>
      {children}
    </mark>
  )
}

/** Live "REC 00:00:00" counter. Updated straight in the DOM to avoid 15 re-renders a second. */
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const start = performance.now()
    const pad = (n: number) => (n < 10 ? '0' : '') + n
    const id = window.setInterval(() => {
      const s = (performance.now() - start) / 1000
      if (ref.current) {
        ref.current.textContent = `REC ${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}:${pad(Math.floor((s * 30) % 30))}`
      }
    }, 66)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span ref={ref} className="tc rec-dot">
      REC 00:00:00
    </span>
  )
}

/** Draggable pill. */
function Sticker({ cls, tone, rotate, text }: (typeof STICKERS)[number]) {
  const [dragging, setDragging] = useState(false)
  const pos = useRef({ sx: 0, sy: 0, ox: 0, oy: 0 })

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pos.current.sx = e.clientX - pos.current.ox
    pos.current.sy = e.clientY - pos.current.oy
    setDragging(true)
  }
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    pos.current.ox = e.clientX - pos.current.sx
    pos.current.oy = e.clientY - pos.current.sy
    e.currentTarget.style.translate = `${pos.current.ox}px ${pos.current.oy}px`
  }

  return (
    <div
      className={`sticker ${cls} tone-${tone}${dragging ? ' drag' : ''}`}
      style={cssVars({ '--r': rotate })}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={() => setDragging(false)}
    >
      {text}
    </div>
  )
}

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const fan = useRef<HTMLDivElement>(null)

  // reels drift with the cursor (parallax)
  useEffect(() => {
    const sec = section.current
    if (!sec || prefersReducedMotion() || !hasFinePointer()) return
    const onMove = (e: PointerEvent) => {
      fan.current?.style.setProperty('--mx', String((e.clientX / window.innerWidth - 0.5) * 2))
      fan.current?.style.setProperty('--my', String((e.clientY / window.innerHeight - 0.5) * 2))
    }
    sec.addEventListener('pointermove', onMove)
    return () => sec.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section ref={section} className="hero" id="top">
      <div>
        <Title />
        <p className="lead">
          I’m a UGC creator in Lisbon. I make beauty, food and lifestyle videos that people{' '}
          <Highlight>
            <em>watch to the end</em>
          </Highlight>
          .
        </p>
        <div className="cta">
          <Button href="#work">See my work</Button>
          <Button variant="ghost" href="#contact">
            Say hello
          </Button>
        </div>
      </div>

      <div ref={fan} className="fan" aria-hidden="true">
        <div className="vf">
          <i />
          <i />
          <i />
          <i />
          <Timecode />
        </div>
        {FAN.map((reel) => (
          <div key={reel.brand} className={`reel ${reel.cls} tone-pink`}>
            <span className="label">{reel.label}</span>
            <Photo src={reel.image} />
            <span className="h">{reel.brand}</span>
          </div>
        ))}
        {STICKERS.map((s) => (
          <Sticker key={s.cls} {...s} />
        ))}
      </div>

      <style jsx global>{`
        .hero {
          position: relative;
          isolation: isolate;
          display: grid;
          gap: 40px;
          align-items: center;
          min-height: 100svh;
          overflow: hidden;
          padding: calc(var(--hh) + 24px) var(--gut) 64px;
        }
        @media (min-width: 900px) {
          .hero {
            grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
            gap: 32px;
          }
        }
        @media (min-width: 1200px) {
          .hero {
            grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
          }
        }

        /* title */
        .hero h1 {
          font-size: clamp(4.5rem, 14vw, 11rem);
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 0.9;
          color: var(--ink);
          cursor: default;
          text-shadow: 0.035em 0.035em 0 var(--lav);
        }
        .hero h1 .wd {
          display: block;
          white-space: nowrap;
        }
        .hero h1 .wd span {
          display: inline-block;
          animation: drop 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: calc(var(--i) * 70ms);
          transition: translate 0.25s, scale 0.25s;
        }
        @keyframes drop {
          from {
            transform: translateY(-120%) rotate(-14deg);
            opacity: 0;
          }
        }

        .hero .lead {
          margin: 32px 0 0;
          max-width: 30rem;
          font-size: clamp(1.25rem, 2.4vw, 1.625rem);
          line-height: 1.45;
          font-weight: 500;
        }
        .cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 32px;
        }

        /* highlighter */
        mark {
          background: linear-gradient(var(--lav), var(--lav)) no-repeat 0 0 / 100% 100%;
          color: var(--ink);
          padding: 0 0.12em;
          border-radius: 0.2em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }
        .js mark {
          background-size: 0 100%;
          color: inherit;
          transition: background-size 0.8s cubic-bezier(0.77, 0, 0.18, 1) 0.15s, color 0.3s 0.5s;
        }
        .js mark.in {
          background-size: 100% 100%;
          color: var(--ink);
        }

        /* reel fan */
        .fan {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: min(440px, 90vw);
        }
        .reel {
          flex: none;
          width: clamp(110px, 26vw, 200px);
          aspect-ratio: 9 / 16;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 14px;
          border-radius: 24px;
          rotate: var(--r);
          translate: calc(var(--mx, 0) * var(--d) * 1px) calc(var(--my, 0) * var(--d) * 1px);
          animation: rise 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: calc(0.5s + var(--k) * 120ms);
          box-shadow: 0 0 0 2px var(--ink), 5px 5px 0 var(--ink);
          transition: scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s;
        }
        @keyframes rise {
          from {
            transform: translateY(80px);
            opacity: 0;
          }
        }
        .reel .label {
          font-size: 0.75rem;
        }
        .reel .h {
          font-size: clamp(1.05rem, 2.4vw, 1.6rem);
        }
        .reel .ph {
          --pr: 14px;
          flex: 1;
          min-height: 0;
          margin: 12px 0;
          border-radius: 14px;
        }
        .f1 {
          --r: -8deg;
          --d: 10;
          --k: 0;
          margin: 48px -22px 0 0;
        }
        .f2 {
          --r: 0deg;
          --d: 22;
          --k: 1;
          z-index: 2;
          width: clamp(130px, 31vw, 236px);
        }
        .f3 {
          --r: 8deg;
          --d: 10;
          --k: 2;
          margin: 48px 0 0 -22px;
        }
        @media (min-width: 900px) and (max-width: 1199px) {
          .reel {
            width: clamp(96px, 12vw, 200px);
          }
          .f2 {
            width: clamp(110px, 14.5vw, 236px);
          }
        }
        @media (min-width: 1200px) {
          .reel {
            width: clamp(180px, 15vw, 224px);
          }
          .f2 {
            width: clamp(210px, 17.5vw, 264px);
          }
        }

        /* stickers */
        .sticker {
          position: absolute;
          z-index: 5;
          padding: 12px 20px;
          border-radius: 999px;
          font: 800 0.95rem var(--sans);
          cursor: grab;
          user-select: none;
          touch-action: none;
          rotate: var(--r);
          animation: pop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 1.3s both;
          transition: scale 0.15s;
          box-shadow: 0 0 0 2px var(--ink), 3px 3px 0 var(--ink);
        }
        .sticker:hover {
          scale: 1.08;
        }
        .sticker.drag {
          cursor: grabbing;
          scale: 1.15;
        }
        .s1 {
          left: 0;
          top: 6%;
        }
        .s2 {
          right: 0;
          top: 0;
        }
        @keyframes pop {
          from {
            scale: 0;
            rotate: -40deg;
          }
        }

        /* viewfinder */
        .vf {
          position: absolute;
          inset: 8px 0;
          pointer-events: none;
          z-index: 6;
          color: var(--ink);
        }
        .vf i {
          position: absolute;
          width: 22px;
          height: 22px;
          border: 3px solid currentColor;
        }
        .vf i:nth-child(1) {
          left: 0;
          top: 0;
          border-right: 0;
          border-bottom: 0;
        }
        .vf i:nth-child(2) {
          right: 0;
          top: 0;
          border-left: 0;
          border-bottom: 0;
        }
        .vf i:nth-child(3) {
          left: 0;
          bottom: 0;
          border-right: 0;
          border-top: 0;
        }
        .vf i:nth-child(4) {
          right: 0;
          bottom: 0;
          border-left: 0;
          border-top: 0;
        }
        .tc {
          position: absolute;
          left: 32px;
          top: -1px;
          display: flex;
          align-items: center;
          gap: 6px;
          font: 700 0.75rem/1 var(--sans);
          letter-spacing: 0.08em;
          font-variant-numeric: tabular-nums;
        }

        @media (hover: hover) and (pointer: fine) {
          .reel:hover {
            scale: 1.03;
            box-shadow: 0 0 0 2px var(--ink), 8px 8px 0 var(--ink);
          }
        }

        @media (max-width: 899px) {
          .fan {
            width: 100%;
            padding-top: 44px;
          }
          .vf {
            inset: 0 8px;
          }
          .vf i {
            width: 16px;
            height: 16px;
            border-width: 2px;
          }
          .tc {
            left: 20px;
            top: -2px;
            font-size: 0.6875rem;
          }
          .s1 {
            left: 0;
            top: 0;
          }
          .f1 {
            margin-right: -8px;
          }
          .f3 {
            margin-left: -8px;
          }
          .reel .h {
            font-size: 0.95rem;
          }
        }
        @media (max-width: 599px) {
          .fan {
            min-height: 280px;
            padding-inline: 8px;
          }
          .reel {
            width: clamp(88px, 27vw, 112px);
            padding: 10px;
            border-radius: 18px;
          }
          .f2 {
            width: clamp(104px, 32vw, 136px);
          }
          .f1,
          .f3 {
            margin-top: 36px;
          }
          .f1 {
            margin-right: -6px;
          }
          .f3 {
            margin-left: -6px;
          }
          .reel .label {
            font-size: 0.625rem;
          }
          .reel .h {
            font-size: 0.8125rem;
          }
          .reel .ph {
            margin: 8px 0;
            border-radius: 10px;
          }
          .sticker {
            padding: 9px 12px;
            font-size: 0.75rem;
          }
          .s1 {
            top: 4px;
          }
          .s2 {
            top: 8px;
          }
        }
      `}</style>
    </section>
  )
}
