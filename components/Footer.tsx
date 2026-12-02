'use client'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#faq', label: 'FAQ' },
  { href: '#top', label: 'Back to top' },
]

export default function Footer() {
  return (
    <footer className="foot">
      <span>© 2026 Daisy Belle</span>
      <nav aria-label="Footer">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>

      <style jsx global>{`
        .foot {
          --line: rgb(43 37 35 / 0.2);
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 16px;
          padding: 32px var(--gut) calc(32px + env(safe-area-inset-bottom, 0px));
          border-top: 1px solid var(--line);
          background: var(--pink);
          color: var(--ink);
          font-size: 0.875rem;
        }
        .foot nav {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }
      `}</style>
    </footer>
  )
}
