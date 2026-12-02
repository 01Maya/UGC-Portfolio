'use client'

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import Button from './ui/Button'
import Heading from './ui/Heading'
import Reveal from './ui/Reveal'
import { cssVars, prefersReducedMotion } from '@/lib/utils'

const REVIEWS = [
  { quote: 'Daisy’s videos felt like a friend’s recommendation. Our click rate doubled.', author: 'Brand manager, Glow Lab', tone: 'pink' },
  { quote: 'Fast, easy to brief and the hooks were better than ours.', author: 'Founder, Oat & Co', tone: 'lav' },
  { quote: 'The content felt natural, engaging, and perfectly aligned with our brand.', author: 'Social lead, Sip Society', tone: 'cream' },
  { quote: 'We reused her clips in ads for months. Great value.', author: 'Marketing lead, Fernwear', tone: 'pink' },
  { quote: 'Professional, on time and genuinely fun to work with.', author: 'Social lead, Sip Society', tone: 'lav' },
]

/** Swipeable stack of review cards: drag the top card away, tap "next", or use the arrow keys. */
export default function Reviews() {
  // order[0] is the card on top
  const [order, setOrder] = useState(() => REVIEWS.map((_, i) => i))
  const cards = useRef<HTMLElement[]>([])
  const drag = useRef<{ card: HTMLElement; startX: number; dx: number } | null>(null)

  const advance = (direction: 1 | -1 = 1) => {
    const top = cards.current[order[0]]
    if (!top) return
    top.style.translate = `${direction * 120}% 0`
    top.style.opacity = '0'
    window.setTimeout(
      () => {
        setOrder((o) => [...o.slice(1), o[0]])
        top.style.translate = ''
      },
      prefersReducedMotion() ? 0 : 260,
    )
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    const top = cards.current[order[0]]
    if (!top || !top.contains(e.target as Node)) return
    drag.current = { card: top, startX: e.clientX, dx: 0 }
    top.setPointerCapture(e.pointerId)
    top.style.transition = 'none'
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    d.dx = e.clientX - d.startX
    d.card.style.translate = `${d.dx}px 0`
    d.card.style.rotate = `${d.dx / 18}deg`
  }
  const onRelease = () => {
    const d = drag.current
    if (!d) return
    drag.current = null
    d.card.style.transition = ''
    d.card.style.rotate = ''
    // a long swipe or a plain tap sends the card to the back
    if (Math.abs(d.dx) > 90 || Math.abs(d.dx) < 4) advance(d.dx < 0 ? -1 : 1)
    else d.card.style.translate = ''
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') advance(1)
    if (e.key === 'ArrowLeft') advance(-1)
  }

  return (
    <section className="sheet" id="reviews">
      <div className="split mid">
        <div>
          <Heading>Reviews</Heading>
          <p className="lead">Drag a card away, or tap next.</p>
          <Reveal className="deck-ctl" index={3}>
            <Button variant="ghost" onClick={() => advance(1)}>
              Next review
            </Button>
            <span className="label" aria-live="polite">
              {order[0] + 1} / {REVIEWS.length}
            </span>
          </Reveal>
        </div>

        <div
          className="deck"
          tabIndex={0}
          role="group"
          aria-label="Reviews, use the arrow keys to switch"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onRelease}
          onPointerCancel={onRelease}
          onKeyDown={onKey}
        >
          {REVIEWS.map((review, i) => {
            const k = order.indexOf(i)
            return (
              <figure
                key={i}
                ref={(el) => {
                  if (el) cards.current[i] = el
                }}
                className={`rc tone-${review.tone}`}
                style={{ ...cssVars({ '--k': k }), zIndex: 10 - k, opacity: k > 2 ? 0 : 1 }}
                aria-hidden={k ? true : false}
              >
                <q>{review.quote}</q>
                <figcaption className="label">{review.author}</figcaption>
              </figure>
            )
          })}
        </div>
      </div>

      <style jsx global>{`
        .deck-ctl {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 32px;
        }
        .deck {
          position: relative;
          width: 100%;
          max-width: 640px;
          height: 300px;
          margin: 0 auto 40px;
          touch-action: pan-y;
        }
        .rc {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          margin: 0;
          padding: clamp(24px, 4vw, 32px);
          border: 2px solid var(--ink);
          border-radius: 28px;
          box-shadow: 6px 6px 0 var(--ink);
          cursor: grab;
          user-select: none;
          transform: translateY(calc(var(--k) * 18px)) scale(calc(1 - var(--k) * 0.05))
            rotate(calc(var(--k) * 2deg));
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), translate 0.25s, opacity 0.3s;
        }
        .rc q {
          font-family: var(--serif);
          font-style: italic;
          font-weight: 400;
          letter-spacing: 0;
          font-size: clamp(1.5rem, 3vw, 2rem);
          line-height: 1.25;
          quotes: none;
        }
      `}</style>
    </section>
  )
}
