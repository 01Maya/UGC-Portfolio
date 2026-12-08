"use client";

import { useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import Heading from "./ui/Heading";
import { useInView } from "@/hooks/useInView";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { clamp, prefersReducedMotion } from "@/lib/utils";

const STATEMENT =
  "I create warm, authentic UGC that turns everyday products into stories people remember — shot, edited and delivered in 3 days.";

const CARD_BIO =
  "I’m Daisy, a Lisbon-based creator who loves capturing real moments and turning everyday products into meaningful stories.";

export default function About() {
  const hang = useRef<HTMLDivElement>(null);
  const [revealRef, isRevealed] = useInView<HTMLDivElement>();
  const drag = useRef<{
    pointerId: number;
    x: number;
    y: number;
    moved: boolean;
  } | null>(null);
  const suppressFlip = useRef(false);

  const statement = useRef<HTMLParagraphElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);

  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useScrollFrame(() => {
    const el = statement.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      words.current.forEach((word) => {
        word.style.opacity = "1";
      });
      return;
    }

    const box = el.getBoundingClientRect();
    const progress = clamp(
      (window.innerHeight * 0.85 - box.top) /
        (window.innerHeight * 0.5 + box.height),
      0,
      1,
    );

    const total = words.current.length;

    words.current.forEach((word, i) => {
      word.style.opacity = String(
        0.25 + 0.75 * clamp(progress * total * 1.1 - i, 0, 1),
      );
    });
  });

  // Drag the card by its ribbon
  const handleDragStart = (event: PointerEvent<HTMLButtonElement>) => {
    if (
      event.button !== 0 ||
      !(event.target instanceof Element) ||
      !event.target.closest(".strap")
    ) {
      suppressFlip.current = false;
      return;
    }

    event.preventDefault();
    suppressFlip.current = false;

    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handleDragMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return;

    const el = hang.current;
    if (!el) return;

    const rawDx = event.clientX - drag.current.x;
    const rawDy = event.clientY - drag.current.y;
    if (Math.abs(rawDx) > 4 || Math.abs(rawDy) > 4) {
      drag.current.moved = true;
    }

    const dx = clamp(rawDx, -100, 100);
    const dy = clamp(rawDy, -65, 80);

    el.style.setProperty("--drag-x", `${(dx * 0.7).toFixed(1)}px`);
    el.style.setProperty("--drag-y", `${(dy * 0.65).toFixed(1)}px`);
    el.style.setProperty("--drag-rotation", `${(dx * 0.1).toFixed(2)}deg`);
  };

  const handleDragEnd = (event: PointerEvent<HTMLButtonElement>) => {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return;

    suppressFlip.current = event.type === "pointerup" && drag.current.moved;
    drag.current = null;

    const el = hang.current;
    if (el) {
      el.style.setProperty("--drag-x", "0px");
      el.style.setProperty("--drag-y", "0px");
      el.style.setProperty("--drag-rotation", "0deg");
    }

    setIsDragging(false);
  };

  const handleKeyboardDrag = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      suppressFlip.current = false;
      return;
    }

    const el = hang.current;
    if (!el) return;

    const keys: Record<string, [number, number]> = {
      ArrowLeft: [-10, 0],
      ArrowRight: [10, 0],
      ArrowUp: [0, -10],
      ArrowDown: [0, 10],
    };

    if (event.key === "Escape") {
      el.style.setProperty("--drag-x", "0px");
      el.style.setProperty("--drag-y", "0px");
      el.style.setProperty("--drag-rotation", "0deg");
      return;
    }

    const movement = keys[event.key];
    if (!movement) return;

    event.preventDefault();

    const x = clamp(
      (parseFloat(el.style.getPropertyValue("--drag-x")) || 0) + movement[0],
      -70,
      70,
    );
    const y = clamp(
      (parseFloat(el.style.getPropertyValue("--drag-y")) || 0) + movement[1],
      -50,
      60,
    );

    el.style.setProperty("--drag-x", `${x}px`);
    el.style.setProperty("--drag-y", `${y}px`);
    el.style.setProperty("--drag-rotation", `${(x * 0.1).toFixed(2)}deg`);
  };

  const wordList = STATEMENT.split(" ");

  return (
    <section className="sheet tone-pink" id="about">
      <div className="split mid">
        {/* Hanging photograph */}
        <div
          ref={(el) => {
            hang.current = el;
            revealRef.current = el;
          }}
          className={`hang${isDragging ? " is-dragging" : ""}${isRevealed ? " is-revealed" : ""}`}
        >
          <div className="hang-sway">
            <button
              type="button"
              className={`flip-card ${flipped ? "is-flipped" : ""}`}
              onClick={() => {
                if (suppressFlip.current) {
                  suppressFlip.current = false;
                  return;
                }
                setFlipped((current) => !current);
              }}
              aria-label="Daisy’s portrait and bio. Drag by the ribbon or use arrow keys to move it."
              aria-pressed={flipped}
              onPointerDown={handleDragStart}
              onPointerMove={handleDragMove}
              onPointerUp={handleDragEnd}
              onPointerCancel={handleDragEnd}
              onLostPointerCapture={handleDragEnd}
              onKeyDown={handleKeyboardDrag}
            >
              <span className="strap" aria-hidden="true">
                <span className="strap-hole" />
                <span className="strap-stitch" />
              </span>

              <span className="flip-inner">
                <span className="flip-face flip-front" aria-hidden={flipped}>
                  <span className="flip-photo">
                    <img src="/images/about-daisy.jpg" alt="Portrait of Daisy" />
                  </span>

                  <span className="flip-caption">hi, it’s me!</span>
                </span>

                <span className="flip-face flip-back" aria-hidden={!flipped}>
                  <span className="back-doodle" aria-hidden="true">
                    <svg viewBox="0 0 40 40" fill="none">
                      <path
                        d="M17 4c0 9-2 11-11 11 9 0 11 2 11 11 0-9 2-11 11-11-9 0-11-2-11-11Z"
                        fill="var(--pink)"
                        stroke="var(--ink)"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M30 25c0 4-1 5-5 5 4 0 5 1 5 5 0-4 1-5 5-5-4 0-5-1-5-5Z"
                        fill="var(--cream)"
                        stroke="var(--ink)"
                        strokeLinejoin="round"
                        strokeWidth="1.25"
                      />
                    </svg>
                  </span>
                  <span className="back-bio">{CARD_BIO}</span>

                  <span className="back-signoff">love, Daisy ♡</span>
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Statement */}
        <div className="about-content">
          <Heading>About me</Heading>

          <p className="say" ref={statement}>
            {wordList.map((word, i) => (
              <span key={i}>
                <span
                  className="w"
                  ref={(el) => {
                    if (el) words.current[i] = el;
                  }}
                >
                  {word}
                </span>
                {i < wordList.length - 1 && " "}
              </span>
            ))}
          </p>
        </div>
      </div>

      <style jsx global>{`
        /* Hanging assembly */

        .hang {
          --drag-x: 0px;
          --drag-y: 0px;
          --drag-rotation: 0deg;

          position: relative;
          width: 100%;
          max-width: 350px;
          margin: 0 auto;
          perspective: 1300px;
          transform-origin: 50% 24px;
          transform: translate3d(var(--drag-x), var(--drag-y), 0)
            rotate(var(--drag-rotation));
          transition: transform 650ms cubic-bezier(0.2, 0.75, 0.25, 1);
          transform-style: preserve-3d;
        }

        .js .hang {
          opacity: 0;
          translate: 0 36px;
          scale: 0.96;
        }

        .js .hang.is-revealed {
          opacity: 1;
          translate: 0 0;
          scale: 1;
          transition:
            opacity 0.7s,
            translate 0.9s cubic-bezier(0.2, 0.8, 0.2, 1),
            scale 0.9s cubic-bezier(0.34, 1.4, 0.64, 1),
            transform 650ms cubic-bezier(0.2, 0.75, 0.25, 1);
        }

        .hang.is-dragging {
          transition: none;
          will-change: transform;
        }

        .hang-sway {
          position: relative;
          padding-top: 65px;
          transform-origin: 50% 24px;
          transform-style: preserve-3d;
          animation: hang-sway 6s ease-in-out infinite;
        }

        .hang.is-dragging .hang-sway {
          animation-play-state: paused;
        }

        @keyframes hang-sway {
          0%,
          100% {
            transform: rotate(-1.2deg);
          }
          50% {
            transform: rotate(1.2deg);
          }
        }

        /* Fabric ribbon */

        .strap {
          position: absolute;
          z-index: 0;
          top: -65px;
          left: 50%;
          width: 58px;
          height: 96px;
          transform: translateX(-50%);
          border: 2px solid var(--ink);
          border-bottom: 0;
          border-radius: 30px 30px 0 0;
          background:
            repeating-linear-gradient(
              90deg,
              transparent 0 7px,
              rgb(255 255 255 / 0.15) 7px 9px
            ),
            var(--lav);
          box-shadow: 3px 2px 0 var(--ink);
          cursor: grab;
          touch-action: none;
          transform-style: preserve-3d;
        }

        .strap:active {
          cursor: grabbing;
        }

        .strap-hole {
          position: absolute;
          top: 12px;
          left: 50%;
          width: 14px;
          height: 14px;
          transform: translateX(-50%);
          border: 2px solid var(--ink);
          border-radius: 50%;
          background: var(--cream);
        }

        .strap-stitch {
          position: absolute;
          right: 8px;
          bottom: 5px;
          left: 8px;
          border-bottom: 2px dashed var(--ink);
          opacity: 0.4;
        }

        /* Flip card */

        .flip-card {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          aspect-ratio: 0.78;
          padding: 0;
          border: 0;
          border-radius: 12px;
          background: transparent;
          color: var(--text);
          cursor: pointer;
          text-align: left;
          transform-style: preserve-3d;
          transition: transform 800ms cubic-bezier(0.2, 0.75, 0.25, 1);
        }

        .flip-card.is-flipped {
          transform: rotateY(180deg);
        }

        .flip-card:focus-visible {
          outline: 3px solid var(--ink);
          outline-offset: 7px;
        }

        .flip-inner {
          position: absolute;
          z-index: 1;
          inset: 0;
          display: block;
          transform-style: preserve-3d;
        }

        .flip-face {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 14px;
          border: 2px solid var(--ink);
          border-radius: 12px;
          background: var(--cream);
          box-shadow: 7px 7px 0 var(--ink);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        /* Front */

        .flip-photo {
          flex: 1;
          min-height: 0;
          overflow: hidden;
          border: 1px solid var(--ink);
          border-radius: 6px;
          background: var(--lav);
        }

        .flip-photo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .flip-caption {
          padding: 14px 2px 2px;
          font: italic 500 1.75rem/1.15 var(--serif);
          text-align: center;
        }

        /* Back */

        .flip-back {
          align-items: center;
          justify-content: center;
          padding: 30px;
          background: var(--lav);
          text-align: center;
          transform: rotateY(180deg);
        }

        .back-doodle {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 36px;
          height: 36px;
          transform: rotate(8deg);
        }

        .back-doodle svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .back-bio {
          max-width: 23ch;
          margin-top: 20px;
          font: 400 clamp(1.3rem, 3vw, 1.7rem)/1.4 var(--serif);
          text-wrap: balance;
        }

        .back-signoff {
          margin-top: 30px;
          font: italic 600 1.35rem/1 var(--serif);
        }

        /* Statement */

        .say {
          margin: 24px 0 0;
          font: 800 clamp(1.5rem, 3.2vw, 2.25rem)/1.3 var(--sans);
        }

        .say .w {
          opacity: 0.5;
          transition: opacity 0.15s;
        }

        /* Responsive */

        @media (max-width: 768px) {
          .hang {
            max-width: 320px;
          }
        }

        @media (max-width: 480px) {
          .hang {
            max-width: 290px;
          }

          .flip-face {
            padding: 10px;
          }

          .flip-back {
            padding: 22px;
          }

          .back-bio {
            font-size: 1.3rem;
          }
        }

        /* Reduced motion */

        @media (prefers-reduced-motion: reduce) {
          .hang,
          .flip-card {
            transition: none;
          }

          .say .w {
            transition: none;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
