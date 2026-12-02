'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Button from './ui/Button'
import { useScrollFrame } from '@/hooks/useScrollFrame'
import { cssVars, prefersReducedMotion } from '@/lib/utils'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

/** Section id -> label shown in the compact island. Order matches the page. */
const SECTION_NAMES: Record<string, string> = {
  top: 'Home',
  work: 'Work',
  services: 'Services',
  process: 'How it works',
  about: 'About',
  reviews: 'Reviews',
  faq: 'Questions',
  contact: 'Contact',
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [current, setCurrent] = useState('')
  const isleRef = useRef<HTMLElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const highlightRef = useRef<HTMLElement>(null)
  const lastSection = useRef('')

  const moveHighlight = useCallback(() => {
    const hl = highlightRef.current
    if (!hl) return
    const active = linksRef.current?.querySelector<HTMLElement>('a[aria-current]')
    if (active) {
      hl.style.left = `${active.offsetLeft}px`
      hl.style.width = `${active.offsetWidth}px`
      hl.style.opacity = '1'
    } else {
      hl.style.opacity = '0'
    }
  }, [])

  // island state + active section while scrolling
  useScrollFrame(() => {
    setCompact(window.scrollY > 80)
    let cur = ''
    Object.keys(SECTION_NAMES).forEach((id) => {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = id
    })
    if (cur === lastSection.current) return
    const first = lastSection.current === ''
    lastSection.current = cur
    setCurrent(cur)
    if (!first && !prefersReducedMotion()) {
      isleRef.current?.animate(
        [{ scale: 1 }, { scale: 1.05, offset: 0.4 }, { scale: 1 }],
        { duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)' },
      )
    }
  })

  useEffect(moveHighlight, [current, moveHighlight])

  useEffect(() => {
    window.addEventListener('resize', moveHighlight)
    document.fonts?.ready.then(moveHighlight)
    return () => window.removeEventListener('resize', moveHighlight)
  }, [moveHighlight])

  // mobile drawer: scroll lock, Escape to close, auto-close on desktop widths
  useEffect(() => {
    document.documentElement.classList.toggle('lock', open)
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        document.getElementById('menu')?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width:900px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onChange)
    }
  }, [open])

  const close = () => setOpen(false)
  const label = SECTION_NAMES[current] ?? 'Home'
  const isCurrent = (href: string) => (href === `#${current}` ? true : undefined)

  return (
    <>
      <a className="skip" href="#work">
        Skip to content
      </a>
      <div className={`scrim${open ? ' on' : ''}`} onClick={close} />
      <header className="isle-wrap">
        <nav
          ref={isleRef}
          className={`isle${compact ? ' compact' : ''}${open ? ' open' : ''}`}
          aria-label="Main"
        >
          <div className="bar">
            <a className="brand" href="#top">
              Daisy Belle
            </a>
            <span className="now label" aria-hidden="true">
              {label}
            </span>
            <div className="links" ref={linksRef}>
              <i className="hl" ref={highlightRef} />
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} aria-current={isCurrent(l.href)}>
                  {l.label}
                </a>
              ))}
            </div>
            <Button flat className="hire" href="#contact">
              Hire me
            </Button>
            <Button
              flat
              className="menu"
              id="menu"
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Close' : 'Menu'}
            </Button>
          </div>
          <div className="drawer" id="drawer">
            <div>
              <div className="dl">
                {LINKS.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-current={isCurrent(l.href)}
                    style={cssVars({ '--n': i })}
                    onClick={close}
                  >
                    {l.label}
                  </a>
                ))}
                <Button flat href="#contact" style={cssVars({ '--n': LINKS.length })} onClick={close}>
                  Hire me
                </Button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <style jsx global>{`
        .skip {
          position: fixed;
          left: 16px;
          top: -80px;
          z-index: 100;
          padding: 12px 20px;
          border-radius: 999px;
          background: var(--lav);
          color: var(--ink);
          font-weight: 800;
          transition: top 0.2s;
        }
        .skip:focus {
          top: calc(12px + env(safe-area-inset-top, 0px));
        }

        .scrim {
          position: fixed;
          inset: 0;
          z-index: 40;
          background: var(--ink);
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.4s, visibility 0s 0.4s;
        }
        .scrim.on {
          opacity: 0.55;
          visibility: visible;
          transition: opacity 0.4s, visibility 0s;
        }

        .isle-wrap {
          position: fixed;
          z-index: 50;
          top: calc(12px + env(safe-area-inset-top, 0px));
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          padding: 0 12px;
          pointer-events: none;
        }
        .isle {
          pointer-events: auto;
          max-width: 100%;
          padding: 6px;
          border-radius: 30px;
          transform-origin: 50% 0;
          animation: land 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          background: var(--cream);
          color: var(--ink);
          box-shadow: 0 0 0 2px var(--ink);
        }
        @keyframes land {
          from {
            scale: 0.4;
            opacity: 0;
            translate: 0 -28px;
          }
        }

        .bar {
          display: flex;
          align-items: center;
          gap: 4px;
          min-height: 48px;
        }
        .brand {
          padding: 0 16px;
          font: 800 1.125rem var(--sans);
          text-decoration: none;
          white-space: nowrap;
        }
        .now {
          max-width: 0;
          opacity: 0;
          overflow: hidden;
          white-space: nowrap;
          color: var(--ink);
          transition: max-width 0.5s cubic-bezier(0.77, 0, 0.18, 1), opacity 0.3s, padding 0.5s;
        }

        .links {
          position: relative;
          display: flex;
          gap: 2px;
          max-width: 560px;
          overflow: hidden;
          transition: max-width 0.5s cubic-bezier(0.77, 0, 0.18, 1), opacity 0.3s;
        }
        .links a {
          position: relative;
          z-index: 1;
          padding: 11px 16px;
          border-radius: 999px;
          font-weight: 700;
          white-space: nowrap;
          text-decoration: none;
          transition: color 0.25s;
        }
        .links a[aria-current] {
          color: var(--ink);
        }
        .links a:focus-visible {
          outline-offset: -3px;
        }
        .hl {
          position: absolute;
          z-index: 0;
          top: 50%;
          height: 40px;
          translate: 0 -50%;
          border-radius: 999px;
          background: var(--pink);
          opacity: 0;
          transition: left 0.45s cubic-bezier(0.34, 1.3, 0.64, 1),
            width 0.45s cubic-bezier(0.34, 1.3, 0.64, 1), opacity 0.3s;
        }
        .btn.hire {
          min-height: 44px;
          padding: 0 20px;
        }
        .btn.menu,
        .drawer {
          display: none;
        }

        /* collapse to a small pill once the page is scrolled */
        .isle.compact:not(:hover):not(:focus-within) .links {
          max-width: 0;
          opacity: 0;
        }
        .isle.compact:not(:hover):not(:focus-within) .now {
          max-width: 180px;
          opacity: 1;
          padding: 0 12px 0 4px;
        }

        .dl a[aria-current] {
          color: var(--ink);
          text-decoration: underline;
          text-decoration-color: var(--lav);
          text-decoration-thickness: 6px;
          text-underline-offset: 4px;
        }

        @media (hover: hover) and (pointer: fine) {
          .links a {
            transition: background-color 0.2s;
          }
          .links a:hover {
            background: var(--pink);
          }
        }

        @media (max-width: 899px) {
          .links,
          .btn.hire {
            display: none;
          }
          .btn.menu {
            display: inline-flex;
            min-height: 44px;
            padding: 0 20px;
          }
          .now {
            max-width: 150px;
            opacity: 1;
          }
          .isle {
            width: min(100%, 400px);
          }
          .bar {
            justify-content: space-between;
          }
          .drawer {
            display: grid;
            grid-template-rows: 0fr;
            visibility: hidden;
            transition: grid-template-rows 0.5s cubic-bezier(0.77, 0, 0.18, 1), visibility 0s 0.5s;
          }
          .isle.open .drawer {
            grid-template-rows: 1fr;
            visibility: visible;
            transition: grid-template-rows 0.5s cubic-bezier(0.77, 0, 0.18, 1), visibility 0s;
          }
          .drawer > div {
            overflow: hidden;
          }
          .dl {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
            padding: 16px 16px 12px;
          }
          .dl a:not(.btn) {
            font: 800 clamp(1.75rem, 8vw, 2.25rem) / 1.25 var(--sans);
            text-decoration: none;
            padding: 4px 0;
          }
          .dl a {
            opacity: 0;
            translate: 0 16px;
            transition: opacity 0.35s, translate 0.35s;
          }
          .isle.open .dl a {
            opacity: 1;
            translate: 0 0;
            transition-delay: calc(var(--n) * 45ms + 150ms);
          }
          .dl .btn {
            margin-top: 16px;
            align-self: stretch;
          }
          /* keep the active-link underline above the base drawer-link rule */
          .dl a[aria-current] {
            text-decoration: underline;
            text-decoration-color: var(--lav);
            text-decoration-thickness: 6px;
            text-underline-offset: 4px;
          }
        }
        @media (max-width: 400px) {
          .now {
            display: none;
          }
        }
      `}</style>
    </>
  )
}
