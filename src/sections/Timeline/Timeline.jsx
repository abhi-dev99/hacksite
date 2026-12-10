import { useEffect, useRef, useState } from "react";
import BoardCard, { CARD_W } from "./components/BoardCard.jsx";
import BoardDecor from "./components/BoardDecor.jsx";
import { SceneDefs } from "./components/SceneArt.jsx";
import Threads from "./components/Threads.jsx";
import TimelineList from "./components/TimelineList.jsx";
import { useReducedMotion } from "./components/useReducedMotion.js";
import { BOARD, timelineEvents } from "./data/timelineData.js";
import "./Timeline.css";

/**
 * TIMELINE section  →  appears at #timeline, preview at /?section=timeline
 *
 * The schedule as a heist planning wall: a corkboard with event cards joined
 * by red string. Scrolling moves a "camera" from card to card.
 * Visitors with "reduce motion" switched on get a plain grid instead.
 * Edit the content in data/timelineData.js.
 */
export default function Timeline() {
  const reduced = useReducedMotion();
  return reduced ? <TimelineList /> : <PlanningWall />;
}

// ── camera helpers ──────────────────────────────────────────
const NOTE_W = 200; // sticky note beside the focused card (desktop)
const NOTE_H = 140; // sticky note below the focused card (mobile)
const MOBILE = 640;
const STOPS = timelineEvents.length + 1; // stop 0 = whole wall, then one per event
const EASE = 0.12; // how quickly the camera catches up with the scroll (0–1)

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

/** Where the camera looks (board coords) and how far it zooms for one stop. */
function cameraFor(stop, vw, vh, cardHeight) {
  if (stop === 0) {
    return { x: BOARD.w / 2, y: BOARD.h / 2, s: Math.min(vw / BOARD.w, vh / BOARD.h) * 0.9 };
  }
  const ev = timelineEvents[stop - 1];
  const mobile = vw < MOBILE;
  const w = mobile ? CARD_W : CARD_W + 18 + NOTE_W;
  const h = cardHeight + (mobile ? NOTE_H : 0);
  const s = clamp(Math.min((vw * 0.86) / w, (vh * 0.74) / h), 0.45, 1.25);
  // nudge down a little so the bottom bar doesn't cover the card
  return { x: ev.x + w / 2, y: ev.y + h / 2 + 20 / s, s };
}

function PlanningWall() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const boardRef = useRef(null);
  const cardRefs = useRef([]);
  const drawRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const board = boardRef.current;
    let raf = 0;
    let shown = null; // progress the camera is showing right now (eases toward the scroll)

    /** 0 … STOPS-1, from how far the page has scrolled through the section */
    const scrollProgress = () => {
      const stageTop = parseFloat(getComputedStyle(stage).top) || 0; // navbar height
      const range = section.offsetHeight - stage.clientHeight;
      return clamp((stageTop - section.getBoundingClientRect().top) / range, 0, 1) * (STOPS - 1);
    };

    const render = (progress) => {
      const i = Math.min(Math.floor(progress), STOPS - 1);
      // hold still on each card for a while, then glide to the next one
      const t = smooth(clamp((progress - i - 0.3) / 0.4, 0, 1));
      const next = Math.min(i + 1, STOPS - 1);

      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const hOf = (stop) => (stop > 0 ? cardRefs.current[stop - 1]?.offsetHeight || 420 : 0);
      const a = cameraFor(i, vw, vh, hOf(i));
      const b = cameraFor(next, vw, vh, hOf(next));

      // step back from the wall a little between two cards
      const dip = i > 0 && next !== i ? 1 - 0.22 * Math.sin(Math.PI * t) : 1;
      const s = lerp(a.s, b.s, t) * dip;
      const x = lerp(a.x, b.x, t);
      const y = lerp(a.y, b.y, t);
      board.style.transform = `translate3d(${vw / 2 - x * s}px, ${vh / 2 - y * s}px, 0) scale(${s})`;

      // red string n draws itself while travelling from event n to event n+1
      drawRefs.current.forEach((path, n) => {
        if (!path) return;
        const from = n + 1;
        const amount = i > from ? 1 : i === from ? t : 0;
        path.style.strokeDashoffset = String(1 - amount);
      });

      const now = Math.round(progress);
      setActive((prev) => (prev === now ? prev : now));
    };

    const tick = () => {
      raf = 0;
      const target = scrollProgress();
      if (shown === null) shown = target; // first frame: no fly-in from the top
      shown += (target - shown) * EASE;
      const settled = Math.abs(target - shown) < 0.001;
      if (settled) shown = target;
      stage.classList.toggle("is-moving", !settled);
      render(shown);
      if (!settled) raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      shown = null; // jump straight to the right spot after a resize
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize); // card heights change once fonts load
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  /** Scroll the page so the camera lands on a stop. */
  const goTo = (stop) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const stageTop = parseFloat(getComputedStyle(stage).top) || 0;
    const top = section.getBoundingClientRect().top + window.scrollY - stageTop;
    const range = section.offsetHeight - stage.clientHeight;
    window.scrollTo({ top: top + (range * stop) / (STOPS - 1), behavior: "smooth" });
  };

  const current = active > 0 ? timelineEvents[active - 1] : null;

  return (
    <section
      ref={sectionRef}
      className="timeline-section"
      style={{ height: `calc(${(STOPS - 1) * 90}svh + 100svh - var(--nav-h))` }}
      aria-labelledby="timeline-heading"
    >
      <SceneDefs />
      <div ref={stageRef} className={`timeline-stage${active > 0 ? " is-focused" : ""}`}>
        <div ref={boardRef} className="timeline-board" style={{ width: BOARD.w, height: BOARD.h }}>
          <BoardDecor />
          <Threads drawRefs={drawRefs} />
          {timelineEvents.map((ev, n) => (
            <BoardCard
              key={ev.id}
              event={ev}
              isActive={active === n + 1}
              onSelect={() => goTo(n + 1)}
              cardRef={(el) => {
                cardRefs.current[n] = el;
              }}
            />
          ))}
        </div>

        <div className="timeline-hud timeline-hud-top">
          <p className="timeline-hud-kicker">04 · The schedule</p>
          <h2 id="timeline-heading" className="timeline-hud-title">
            Timeline <span>· The Plan</span>
          </h2>
        </div>

        <p className={`timeline-hint${active === 0 ? " is-visible" : ""}`} aria-hidden="true">
          Scroll to follow the thread ↓
        </p>

        <nav className="timeline-hud timeline-hud-bottom" aria-label="Timeline steps">
          <p className="timeline-hud-label" aria-live="polite">
            {current ? (
              <>
                <b>{current.phase}</b>/{String(timelineEvents.length).padStart(2, "0")} · {current.title}
              </>
            ) : (
              "The whole plan"
            )}
          </p>
          <ol className="timeline-dots">
            {Array.from({ length: STOPS }, (_, stop) => (
              <li key={stop}>
                <button
                  type="button"
                  className={`timeline-dot${stop === active ? " is-active" : ""}${stop === 0 ? " is-overview" : ""}`}
                  aria-label={stop === 0 ? "Show the whole plan" : `Go to ${timelineEvents[stop - 1].title}`}
                  aria-current={stop === active ? "step" : undefined}
                  onClick={() => goTo(stop)}
                />
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
