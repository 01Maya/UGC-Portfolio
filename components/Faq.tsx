'use client'

import { useState } from 'react'
import Heading from './ui/Heading'
import Reveal from './ui/Reveal'

const QUESTIONS = [
  { q: 'How fast do you deliver?', a: 'Most videos arrive within 3 days of an approved script.' },
  { q: 'Can I run the videos as ads?', a: 'Yes. Whitelisting and ad usage rights can be added to any package.' },
  { q: 'Do I get the raw footage?', a: 'Raw clips come with the bundle and monthly plans, or as an add-on.' },
  { q: 'What do you need from me?', a: 'The product, your goal and any brand do’s and don’ts. I handle the rest.' },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="sheet" id="faq">
      <div className="split">
        <div className="stick">
          <Heading>Questions</Heading>
          <p className="lead">Anything else? Message me and I’ll reply within a day.</p>
        </div>
        <div className="list">
          {QUESTIONS.map((item, i) => (
            <Reveal key={item.q} index={i} className="q" data-open={open === i}>
              <button
                aria-expanded={open === i}
                onClick={() => setOpen((prev) => (prev === i ? null : i))}
              >
                <span>{item.q}</span>
                <i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .list {
          display: grid;
          gap: 20px;
        }
        .q {
          border: 2px solid var(--ink);
          border-radius: 20px;
          background: var(--pink);
          box-shadow: 6px 6px 0 var(--ink);
          transition: scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s;
        }
        .q[data-open='true'] {
          background: var(--lav);
        }
        .q button {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          width: 100%;
          padding: 24px 28px;
          border: 0;
          border-radius: 20px;
          background: none;
          color: inherit;
          text-align: left;
          font: 700 1.25rem/1.3 var(--sans);
          letter-spacing: -0.01em;
          cursor: pointer;
        }
        .q button i {
          display: grid;
          place-items: center;
          flex: none;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--lav);
          box-shadow: inset 0 0 0 2px var(--ink);
          font-style: normal;
          font-size: 1.375rem;
          font-weight: 700;
          line-height: 1;
          transition: rotate 0.3s;
        }
        .q[data-open='true'] button i {
          rotate: 45deg;
          background: var(--cream);
        }
        .q .a {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s;
        }
        .q[data-open='true'] .a {
          grid-template-rows: 1fr;
        }
        .q .a > div {
          overflow: hidden;
        }
        .q .a p {
          margin: 0;
          padding: 0 28px 26px;
          max-width: 36rem;
          font-size: 1.0625rem;
        }

        @media (hover: hover) and (pointer: fine) {
          .q:hover {
            scale: 1.015;
          }
        }
      `}</style>
    </section>
  )
}
