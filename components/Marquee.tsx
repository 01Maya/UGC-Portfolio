'use client'

const BRANDS = ['Glow Lab', 'Oat & Co', 'Fernwear', 'Sip Society', 'Nook', 'PawPal']
const REPEAT = 4

/** Endless brand ticker. Even items are outlined; hover pauses it. */
export default function Marquee() {
  const items = Array.from({ length: REPEAT }, (_, round) =>
    BRANDS.map((brand) => ({ brand, key: `${round}-${brand}` })),
  ).flat()

  return (
    <div className="band" aria-hidden="true">
      <div className="track">
        {items.map(({ brand, key }) => (
          <span key={key}>{brand}</span>
        ))}
      </div>

      <style jsx global>{`
        .band {
          background: var(--cream);
          color: var(--ink);
          border-top: 1px solid var(--line);
          padding: 24px 0 calc(24px + var(--r));
          overflow: hidden;
          white-space: nowrap;
        }
        .track {
          display: inline-flex;
          animation: slide 30s linear infinite;
        }
        .band:hover .track {
          animation-play-state: paused;
        }
        .track span {
          font: 800 clamp(1.5rem, 4vw, 2.5rem) var(--sans);
          padding: 0 28px;
        }
        .track span:nth-child(even) {
          color: transparent;
          -webkit-text-stroke: 1.5px var(--ink);
        }
        @keyframes slide {
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  )
}
