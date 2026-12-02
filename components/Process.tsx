'use client'

import { useRef, useState } from 'react'
import Heading from './ui/Heading'
import { useScrollFrame } from '@/hooks/useScrollFrame'
import { prefersReducedMotion } from '@/lib/utils'

const STEPS = [
  { title: 'You send the brief', text: 'Product, goal and anything you want me to avoid.' },
  { title: 'I write hooks and a script', text: 'You approve the angle before I film anything.' },
  { title: 'I shoot and edit', text: 'Natural light, real hands, captions added.' },
  { title: 'You get your files', text: 'Delivered in 3 days, ready to post or run as ads.' },
]

export default function Process() {
  const refs = useRef<HTMLDivElement[]>([])
  const [lit, setLit] = useState<boolean[]>([])

  // a step lights up once it passes 70% of the viewport height
  useScrollFrame(() => {
    const reduced = prefersReducedMotion()
    const line = window.innerHeight * 0.7
    const next = refs.current.map((el) => reduced || el.getBoundingClientRect().top < line)
    setLit((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next))
  })

  return (
    <section className="sheet" id="process">
      <div className="split">
        <div className="stick">
          <Heading>How it works</Heading>
          <p className="lead">Four steps, one inbox, no surprises.</p>
        </div>
        <div className="steps">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              ref={(el) => {
                if (el) refs.current[i] = el
              }}
              className={`step${lit[i] ? ' on' : ''}`}
            >
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .step {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: clamp(16px, 3vw, 32px);
          padding: clamp(28px, 4vw, 44px) 0;
          border-top: 1px solid var(--line);
          opacity: 0.6;
          transition: opacity 0.4s;
        }
        .step:last-child {
          border-bottom: 1px solid var(--line);
        }
        .step.on {
          opacity: 1;
        }
        .num {
          min-width: 1.5em;
          font: 800 clamp(2.5rem, 6vw, 4rem) / 1 var(--sans);
          color: var(--ink);
        }
        .step h3 {
          font-size: clamp(1.5rem, 3.4vw, 2.25rem);
        }
        .step p {
          margin: 8px 0 0;
          max-width: 30rem;
          font-size: 1rem;
          line-height: 1.55;
        }
      `}</style>
    </section>
  )
}
