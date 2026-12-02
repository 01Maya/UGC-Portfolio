'use client'

import { useState, type MouseEvent } from 'react'
import Button from './ui/Button'
import Heading from './ui/Heading'
import Reveal from './ui/Reveal'
import { prefersReducedMotion } from '@/lib/utils'

type Plan = {
  title: string
  blurb: string
  features: string[]
  price: string
  popular?: boolean
}

const PLANS: Plan[] = [
  {
    title: 'Single video',
    blurb: 'One polished video for a launch or a test.',
    features: ['1 video, 15–30 seconds', '1 hook and caption', '1 round of edits'],
    price: 'From $150',
  },
  {
    title: 'Content bundle',
    blurb: 'Three angles so you can see what lands.',
    features: ['3 videos, 3 different hooks', 'Raw clips included', '2 rounds of edits'],
    price: 'From $400',
    popular: true,
  },
  {
    title: 'Monthly partner',
    blurb: 'Fresh content every week, all month.',
    features: ['8 videos a month', 'Whitelisting rights', 'Priority turnaround'],
    price: 'From $900 a month',
  },
]

export default function Services() {
  const [selected, setSelected] = useState<number | null>(null)

  /** Click toggles the plan and sends a lilac ripple out from the pointer. */
  const select = (e: MouseEvent<HTMLElement>, index: number) => {
    setSelected((prev) => (prev === index ? null : index))
    if (prefersReducedMotion()) return

    const card = e.currentTarget
    const ripples = card.querySelector('.rip')
    if (!ripples) return
    const r = card.getBoundingClientRect()
    const x = e.detail ? e.clientX - r.left : r.width / 2
    const y = e.detail ? e.clientY - r.top : r.height / 2
    const dot = document.createElement('i')
    dot.style.left = `${x}px`
    dot.style.top = `${y}px`
    ripples.appendChild(dot)
    const scale = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) / 10 + 2
    dot.animate(
      [
        { transform: 'scale(0)', opacity: 0.9 },
        { transform: `scale(${scale})`, opacity: 0 },
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' },
    ).onfinish = () => dot.remove()
    card.animate([{ scale: '.97' }, { scale: '1.03' }, { scale: '1' }], {
      duration: 350,
      easing: 'ease-out',
    })
  }

  return (
    <section className="sheet" id="services">
      <Heading>Services</Heading>
      <p className="lead">Pick a package, or tell me what you need and I’ll quote it.</p>

      <div className="plans">
        {PLANS.map((plan, i) => (
          <Reveal
            key={plan.title}
            as="article"
            index={i}
            className={`plan tone-pink${plan.popular ? ' pop' : ''}${selected === i ? ' sel' : ''}`}
            aria-current={selected === i ? 'true' : undefined}
            onClick={(e: MouseEvent<HTMLElement>) => select(e, i)}
          >
            <span className="rip" aria-hidden="true" />
            <h3>{plan.title}</h3>
            <p>{plan.blurb}</p>
            <ul>
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="price">{plan.price}</div>
            <Button variant={plan.popular ? 'solid' : 'ghost'} href="#contact">
              Book this
            </Button>
          </Reveal>
        ))}
      </div>

      <style jsx global>{`
        .plans {
          display: grid;
          gap: clamp(24px, 3vw, 40px);
          margin-top: 56px;
          align-items: stretch;
        }
        @media (min-width: 960px) {
          .plans {
            grid-template-columns: repeat(3, 1fr);
          }
          .plan.pop {
            margin-block: -20px;
            padding-block: calc(32px + 20px);
          }
        }

        .plan {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: clamp(24px, 3vw, 32px);
          border-radius: 28px;
          cursor: pointer;
        }
        .plan:not(.pop) {
          border: 0;
          box-shadow: none;
        }
        .plan.pop {
          background: var(--lav);
          border: 2px solid var(--ink);
          box-shadow: 6px 6px 0 var(--ink);
        }
        .plan.pop::before {
          content: 'Most popular';
          position: absolute;
          top: -15px;
          left: 24px;
          padding: 5px 14px;
          border-radius: 999px;
          background: var(--cream);
          color: var(--ink);
          font: 700 0.8125rem var(--sans);
          box-shadow: inset 0 0 0 2px var(--ink);
        }
        .plan h3 {
          font-size: 1.75rem;
        }
        .plan p {
          margin: 0;
        }
        .plan ul {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 8px;
        }
        .plan li {
          padding-top: 8px;
          border-top: 1px solid var(--line);
          font-size: 1rem;
          line-height: 1.55;
        }
        .plan .price {
          margin-top: auto;
          padding-top: 12px;
          font: 800 1.5rem var(--sans);
          font-variant-numeric: tabular-nums;
        }
        .plan .btn {
          align-self: flex-start;
        }
        .plan.pop .btn:not(.ghost) {
          background: var(--cream);
          color: var(--ink);
          box-shadow: inset 0 0 0 2px var(--ink);
        }

        /* entrance transition (staggered) + press feedback */
        .js .plan.rise.in {
          transition: opacity 0.7s, translate 0.9s cubic-bezier(0.2, 0.8, 0.2, 1),
            scale 0.9s cubic-bezier(0.34, 1.4, 0.64, 1),
            transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s,
            background-color 0.3s;
          transition-delay: calc(var(--i, 0) * 90ms), calc(var(--i, 0) * 90ms),
            calc(var(--i, 0) * 90ms), 0s, 0s, 0s;
        }
        .plan:active {
          transform: scale(0.97);
        }

        /* ripple layer */
        .plan > *:not(.rip) {
          position: relative;
        }
        .rip {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
        }
        .rip i {
          position: absolute;
          width: 20px;
          height: 20px;
          margin: -10px 0 0 -10px;
          border-radius: 50%;
          background: var(--lav);
        }

        /* selected state */
        .plans:has(.sel) .plan.pop:not(.sel) {
          background: var(--pink);
        }
        .plan.sel {
          background: var(--lav);
          box-shadow: 0 0 0 2px var(--ink), 6px 6px 0 var(--ink);
          transform: translateY(-6px);
        }
        .plan.sel::after {
          content: '✓';
          position: absolute;
          top: 16px;
          right: 16px;
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--cream);
          box-shadow: inset 0 0 0 2px var(--ink);
          font: 700 1rem var(--sans);
          animation: chk 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes chk {
          from {
            scale: 0;
          }
        }

        @media (hover: hover) and (pointer: fine) {
          .plan:hover {
            transform: scale(1.03);
          }
          .plan.sel:hover {
            transform: translateY(-6px) scale(1.03);
          }
        }
      `}</style>
    </section>
  )
}
