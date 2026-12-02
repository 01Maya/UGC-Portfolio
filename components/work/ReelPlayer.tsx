'use client'

import { useEffect, useRef } from 'react'
import Button from '../ui/Button'
import Photo from '../ui/Photo'

export type PlayerReel = {
  niche: string
  brand: string
  image: string
  video: string
  tone: 'pink' | 'lav' | 'cream'
}

type Props = {
  reel: PlayerReel | null
  onClose: () => void
}

/** Modal "phone screen" for a reel. Shows the video when one exists, otherwise a placeholder. */
export default function ReelPlayer({ reel, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (reel && !d.open) d.showModal?.()
    if (!reel && d.open) d.close()
  }, [reel])

  return (
    <>
      <dialog
        ref={dialog}
        className="player"
        aria-label="Video player"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        {reel && (
          <div className="p-in">
            <div className={`screen tone-${reel.tone}`}>
              <span className="label">{reel.niche}</span>
              <Photo src={reel.image} reveal={false} />
              <div>
                <div className="h">{reel.brand}</div>
                {!reel.video && <p>Full video coming soon.</p>}
              </div>
              {reel.video && <video src={reel.video} controls autoPlay playsInline />}
            </div>
            <Button variant="ghost" onClick={() => dialog.current?.close()}>
              Close
            </Button>
          </div>
        )}
      </dialog>

      <style jsx global>{`
        .player {
          --ring: var(--lav);
          max-width: 100vw;
          max-height: 100dvh;
          margin: auto;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--cream);
          overflow: visible;
        }
        .player::backdrop {
          background: rgb(43 37 35 / 0.85);
        }
        .player[open] {
          animation: dpop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes dpop {
          from {
            scale: 0.85;
            opacity: 0;
          }
        }
        .p-in {
          display: grid;
          justify-items: center;
          gap: 16px;
          padding: 16px;
        }
        .screen {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: min(76dvh, 640px);
          aspect-ratio: 9 / 16;
          max-width: 88vw;
          padding: 24px;
          border-radius: var(--r);
          overflow: hidden;
        }
        .screen .h {
          font-size: clamp(2.25rem, 8vw, 3.25rem);
          letter-spacing: -0.02em;
        }
        .screen p {
          margin: 12px 0 0;
        }
        .screen .ph {
          --pr: 18px;
          flex: 1;
          min-height: 0;
          margin: 20px 0;
          border-radius: 18px;
        }
        .screen video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          background: var(--ink);
        }
      `}</style>
    </>
  )
}
