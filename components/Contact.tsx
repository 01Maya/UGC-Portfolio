'use client'

import { useEffect, useRef, useState } from 'react'
import Button from './ui/Button'
import Heading from './ui/Heading'
import { EMAIL, stopPlaceholder } from '@/lib/utils'

const SOCIALS = ['Instagram', 'TikTok']

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = () => {
    const done = () => {
      setCopied(true)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    }
    const fallback = () => {
      window.location.href = `mailto:${EMAIL}`
    }
    try {
      navigator.clipboard.writeText(EMAIL).then(done, fallback)
    } catch {
      fallback()
    }
  }

  return (
    <section className="sheet contact tone-pink" id="contact">
      <Heading>
        Let’s work <em>together</em>
      </Heading>
      <p className="lead">Tell me about your product and I’ll reply within a day.</p>
      <a className="mail" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="acts">
        <Button magnetic aria-live="polite" onClick={copy}>
          {copied ? 'Copied' : 'Copy email'}
        </Button>
        <Button magnetic variant="ghost" href={`mailto:${EMAIL}`}>
          Write to me
        </Button>
      </div>
      <div className="social">
        {SOCIALS.map((name) => (
          <a key={name} href="#" onClick={stopPlaceholder}>
            {name}
          </a>
        ))}
      </div>

      <style jsx global>{`
        .contact {
          text-align: center;
        }
        .contact h2 {
          font-size: clamp(2.75rem, 10vw, 7rem);
          letter-spacing: -0.035em;
        }
        .contact .lead {
          margin-inline: auto;
          text-align: center;
        }
        .mail {
          display: inline-block;
          overflow-wrap: anywhere;
          margin-top: 32px;
          font: 800 clamp(1.25rem, 4vw, 2.25rem) var(--sans);
          color: var(--ink);
          text-underline-offset: 8px;
          text-decoration-thickness: 3px;
        }
        .acts {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 32px;
        }
        .social {
          display: flex;
          justify-content: center;
          gap: 24px;
          margin-top: 48px;
          font-weight: 700;
        }
      `}</style>
    </section>
  )
}
