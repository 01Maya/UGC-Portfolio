"use client";

import { useCallback, useRef, useState } from "react";
import Heading from "./ui/Heading";
import CursorTip from "./work/CursorTip";
import ReelPlayer from "./work/ReelPlayer";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { clamp, prefersReducedMotion, stopPlaceholder } from "@/lib/utils";

type Reel = {
  brand: string;
  niche: string;
  dur: string;
  image: string;
  /** Add a video URL here to play it in the modal instead of the "coming soon" note. */
  video: string;
  tone: "pink" | "lav" | "cream";
  note: string;
  tags: string[];
  result: string;
};

const REELS: Reel[] = [
  {
    brand: "Glow Lab",
    niche: "Skincare",
    dur: "0:24",
    image: "/images/glow-lab.jpg",
    video: "",
    tone: "pink",
    note: "A serum launch told as a real morning routine: the dropper close-up, a first-person texture test, then the bare-skin check. Natural window light, no filters.",
    tags: ["Product launch", "Voiceover", "Captions"],
    result: "Click rate doubled on paid social.",
  },
  {
    brand: "Oat & Co",
    niche: "Food",
    dur: "0:18",
    image: "/images/oat-co.jpg",
    video: "",
    tone: "pink",
    note: "A 20-second breakfast made for the scroll: the honey pour, the first spoonful, the crunch on camera. Shot overhead and close up so the texture does the selling.",
    tags: ["Recipe video", "Close-up audio", "3 hooks"],
    result: "Hooks beat the brand’s in-house versions.",
  },
  {
    brand: "Fernwear",
    niche: "Fashion",
    dur: "0:31",
    image: "/images/fernwear.jpg",
    video: "",
    tone: "pink",
    note: "A try-on that shows the fit, the fabric and three ways to style one sweater. Real movement, no posing, with the fern detail on camera.",
    tags: ["Try-on", "Styling", "Ad-ready"],
    result: "Clips reused in paid ads for months.",
  },
  {
    brand: "Sip Society",
    niche: "Drinks",
    dur: "0:15",
    image: "/images/sip-society.jpg",
    video: "",
    tone: "pink",
    note: "An iced matcha pour with the ice cracking and the first sip. Short, satisfying and cut to loop.",
    tags: ["Drink reveal", "Looping edit", "Raw clips included"],
    result: "Delivered on schedule, ready to post.",
  },
];

export default function Work() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const stage = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLButtonElement>(null);
  const durText = useRef<HTMLSpanElement>(null);
  const items = useRef<HTMLAnchorElement[]>([]);
  const shots = useRef<HTMLImageElement[]>([]);
  const bars = useRef<HTMLElement[]>([]);
  const current = useRef(-1);
  const zIndex = useRef(1);

  // The phone scrubs through the reels as the list scrolls past.
  const sync = useCallback(() => {
    const stageEl = stage.current;
    if (!stageEl || !items.current.length) return;

    const stacked =
      window.matchMedia("(max-width:899px)").matches &&
      !window.matchMedia("(max-height:520px) and (orientation:landscape)")
        .matches;
    const line = stacked
      ? stageEl.getBoundingClientRect().bottom +
        Math.min(window.innerHeight * 0.15, 110)
      : window.innerHeight * 0.5;

    let a = 0;
    items.current.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= line) a = i;
    });
    const r = items.current[a].getBoundingClientRect();
    const p = clamp((line - r.top) / r.height, 0, 1);

    bars.current.forEach((bar, j) =>
      bar.style.setProperty("--p", String(j < a ? 1 : j === a ? p : 0)),
    );
    const [min, sec] = REELS[a].dur.split(":").map(Number);
    const t = Math.round(p * (min * 60 + sec));
    if (durText.current)
      durText.current.textContent = `0:${t < 10 ? "0" : ""}${t} / ${REELS[a].dur}`;

    if (a === current.current) return;
    const first = current.current === -1;
    current.current = a;
    setActive(a);
    if (first) return;

    // wipe the new screenshot in over the old one
    const img = shots.current[a];
    if (!img) return;
    img.style.transition = "none";
    img.style.clipPath = "inset(100% 0 0 0)";
    img.style.scale = "1.15";
    img.style.zIndex = String(++zIndex.current);
    void img.offsetWidth;
    img.style.transition = prefersReducedMotion()
      ? "none"
      : "clip-path .8s cubic-bezier(.77,0,.18,1),scale 1.4s cubic-bezier(.2,.7,.2,1)";
    img.style.clipPath = "inset(0)";
    img.style.scale = "1";
  }, []);

  useScrollFrame(sync);

  const reel = REELS[active];
  const player = openIndex === null ? null : REELS[openIndex];

  return (
    <>
      <section className="sheet work tone-pink" id="work">
        <Heading>My work</Heading>
        <p className="lead">Videos I’ve made for brands. Tap one to watch.</p>

        <div className="reels">
          <div className="stage" ref={stage}>
            <button
              ref={phone}
              className="phone"
              aria-label="Watch the reel on screen"
              onClick={() => setOpenIndex(Math.max(current.current, 0))}
            >
              <div className="shots">
                {REELS.map((r, i) => (
                  <img
                    key={r.brand}
                    ref={(el) => {
                      if (el) shots.current[i] = el;
                    }}
                    src={r.image}
                    alt=""
                  />
                ))}
              </div>
              <span className="rec rec-dot" aria-hidden="true">
                REC
              </span>
              <div className="bars" aria-hidden="true">
                {REELS.map((r, i) => (
                  <i
                    key={r.brand}
                    ref={(el) => {
                      if (el) bars.current[i] = el;
                    }}
                  />
                ))}
              </div>
              <div className="cap">
                <span className="meta">
                  <span className="label">{reel.niche}</span>
                  <span className="label" ref={durText}>
                    {`0:00 / ${REELS[0].dur}`}
                  </span>
                </span>
                <span className="h">{reel.brand}</span>
              </div>
            </button>
          </div>

          <div className="wks">
            {REELS.map((r, i) => (
              <a
                key={r.brand}
                ref={(el) => {
                  if (el) items.current[i] = el;
                }}
                className={`wk${active === i ? " on" : ""}`}
                href="#"
                onClick={(e) => {
                  stopPlaceholder(e);
                  setOpenIndex(i);
                }}
              >
                <span className="h">{r.brand}</span>
                <span className="meta">
                  <span className="label">{r.niche}</span>
                  <span className="label dur">{r.dur}</span>
                </span>
                <p className="note">{r.note}</p>
                <ul className="tags">
                  {r.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <p className="res">
                  <b>Result:</b> {r.result}
                </p>
                <span className="go">Watch reel</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ReelPlayer reel={player} onClose={() => setOpenIndex(null)} />
      <CursorTip targetRef={phone} />

      <style jsx global>{`
        .reels {
          display: grid;
          gap: 8px;
          grid-template-areas: "stage" "list";
        }
        .wks {
          grid-area: list;
        }

        /* sticky phone */
        .stage {
          grid-area: stage;
          position: sticky;
          top: 0;
          z-index: 5;
          justify-self: stretch;
          display: flex;
          justify-content: center;
          padding: calc(var(--hh) + env(safe-area-inset-top, 0px) + 4px) 0 16px;
          background: var(--pink);
        }
        .phone {
          container-type: inline-size;
          display: block;
          position: relative;
          width: min(70vw, calc(40svh * 9 / 16), 260px);
          height: auto;
          aspect-ratio: 9 / 16;
          padding: 0;
          border: 7px solid var(--cream);
          border-radius: 34px;
          background: var(--cream);
          overflow: hidden;
          cursor: pointer;
          color: var(--cream);
          font: inherit;
          text-align: left;
          box-shadow:
            0 0 0 2px var(--ink),
            8px 8px 0 var(--ink);
          transition:
            scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
            box-shadow 0.25s;
        }
        .shots {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .shots img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          clip-path: inset(100% 0 0 0);
        }
        .shots img:first-child {
          clip-path: inset(0);
        }
        .rec {
          position: absolute;
          z-index: 2;
          top: 24px;
          left: 14px;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 8px;
          border-radius: 999px;
          background: var(--lav);
          color: var(--ink);
          font: 700 0.6875rem/1 var(--sans);
          letter-spacing: 0.1em;
        }
        .bars {
          position: absolute;
          z-index: 2;
          left: 14px;
          right: 14px;
          top: 14px;
          display: flex;
          gap: 4px;
        }
        .bars i {
          flex: 1;
          height: 3px;
          border-radius: 2px;
          background: rgb(43 37 35 / 0.35);
          overflow: hidden;
        }
        .bars i::after {
          content: "";
          display: block;
          height: 100%;
          background: var(--cream);
          transform: scaleX(var(--p, 0));
          transform-origin: 0 50%;
        }
        .cap {
          position: absolute;
          z-index: 2;
          left: 12px;
          right: 12px;
          bottom: 12px;
          display: grid;
          gap: 4px;
          padding: 10px 14px;
          border-radius: 16px;
          background: var(--cream);
          color: var(--ink);
        }
        .cap .h {
          font-size: clamp(1.25rem, 10cqw, 2.75rem);
          letter-spacing: -0.02em;
        }
        .cap .label {
          font-size: clamp(0.6875rem, 4.2cqw, 0.875rem);
        }
        .cap .meta,
        .cap .label {
          white-space: nowrap;
        }
        .cap .meta {
          justify-content: space-between;
          font-variant-numeric: tabular-nums;
        }
        .meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* reel list */
        .wk {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
          min-height: 46vh;
          padding: 24px 0;
          border-top: 1px solid var(--line);
          color: var(--ink);
          text-decoration: none;
        }
        .wk .h {
          font-size: clamp(2.75rem, 8.5vw, 7rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 0.95;
          overflow-wrap: anywhere;
          color: transparent;
          -webkit-text-stroke: 2px var(--ink);
          transition: color 0.5s;
        }
        .wk.on .h {
          color: var(--ink);
        }
        .dur {
          padding: 4px 12px;
          border-radius: 999px;
          box-shadow: inset 0 0 0 2px var(--line);
          font-variant-numeric: tabular-nums;
        }
        .wk .note {
          max-width: 30rem;
          margin: 0;
          font-size: 1rem;
          line-height: 1.55;
        }
        .wk .res {
          margin: 0;
        }
        .wk .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .wk .tags li {
          padding: 6px 14px;
          border-radius: 999px;
          font: 700 0.875rem var(--sans);
          letter-spacing: 0.01em;
          box-shadow: inset 0 0 0 2px var(--line);
        }
        .wk .note,
        .wk .tags,
        .wk .res {
          opacity: 0.82;
          transition: opacity 0.5s;
        }
        .wk.on .note,
        .wk.on .tags,
        .wk.on .res {
          opacity: 1;
        }
        .go {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 22px;
          border-radius: 999px;
          background: var(--lav);
          color: var(--ink);
          font: 800 1rem var(--sans);
          box-shadow:
            inset 0 0 0 2px var(--ink),
            0 4px 0 var(--ink);
          opacity: 0;
          translate: 0 8px;
          transition:
            opacity 0.4s,
            translate 0.4s;
        }
        .wk.on .go {
          opacity: 1;
          translate: 0 0;
        }

        @media (hover: hover) and (pointer: fine) {
          .phone:hover {
            scale: 1.03;
            box-shadow:
              0 0 0 2px var(--ink),
              11px 11px 0 var(--ink);
          }
          .wk:hover .h {
            color: var(--ink);
          }
          .wk:hover .go {
            opacity: 1;
            translate: 0 0;
          }
        }

        /* short landscape phones: list on the left, phone on the right */
        @media (max-width: 899px) and (max-height: 520px) and (orientation: landscape) {
          .reels {
            grid-template-columns: minmax(0, 1fr) minmax(0, auto);
            grid-template-areas: "list stage";
            gap: 24px;
            align-items: start;
          }
          .stage {
            align-self: start;
            top: var(--hh);
            padding: 0;
            background: none;
          }
          .phone {
            width: calc(64svh * 9 / 16);
          }
          .wk {
            min-height: 80vh;
          }
        }
        @media (min-width: 900px) {
          .reels {
            grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
            grid-template-areas: "list stage";
            gap: 48px;
            align-items: start;
          }
          .stage {
            align-self: start;
            top: calc(var(--hh) + 24px);
            padding: 0;
            background: none;
            min-width: 0;
          }
          .phone {
            width: min(100%, 360px, calc(74vh * 9 / 16));
            height: auto;
            border-width: 9px;
            border-radius: 42px;
          }
          .wk {
            min-height: 62vh;
          }
        }
      `}</style>
    </>
  );
}
