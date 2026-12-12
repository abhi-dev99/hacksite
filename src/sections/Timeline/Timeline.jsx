import { useEffect, useRef, useState } from "react";
import BoardDecor from "./components/BoardDecor.jsx";
import Dossier from "./components/Dossier.jsx";
import Polaroid, { CARD_W } from "./components/Polaroid.jsx";
import StringLayer from "./components/StringLayer.jsx";
import TimelineList from "./components/TimelineList.jsx";
import { useReducedMotion } from "./components/useReducedMotion.js";
import { BOARD, planIntro, timelineEvents } from "./data/timelineData.js";
import "./Timeline.css";

/**
 * TIMELINE section  →  appears at #timeline, preview at /?section=timeline
 *
 * "The Heist Plan": a lamp-lit corkboard with photo polaroids joined by red
 * string. Scrolling moves a camera from photo to photo while a case file
 * (the dossier) shows the details. Reduced motion → a plain list.
 * Edit the content in data/timelineData.js.
 */
export default function Timeline() {
  return useReducedMotion() ? <TimelineList /> : <HeistPlan />;
}

const STOPS = timelineEvents.length + 1; // 0 = whole board, then one per event
const EASE = 0.1; // camera catch-up per frame (0–1): lower = floatier
const DESKTOP = 1024; // dossier beside the board from here up
const WIDE = 1280; // step list on the left from here up
const SHEET = 0.46; // mobile: share of the stage the dossier sheet covers

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

/** The free area of the stage the camera frames (not covered by panels).
 *  Uses the same media queries as Timeline.css so both always agree. */
function frameOf(vw, vh) {
  const desktop = window.matchMedia(`(min-width: ${DESKTOP}px)`).matches;
  const wide = window.matchMedia(`(min-width: ${WIDE}px)`).matches;
  const left = wide ? 230 : 0;
  const right = desktop ? Math.min(420, window.innerWidth * 0.34) + 24 : 0;
  const bottom = desktop ? 0 : vh * SHEET;
  return { x: left, y: 0, w: vw - left - right, h: vh - bottom };
}

/** Camera target for a stop: point on the board + zoom + spotlight radius. */
function cameraFor(stop, f, cardH) {
  if (stop === 0) {
    const s = Math.min(f.w / BOARD.w, f.h / BOARD.h) * 0.94;
    return { x: BOARD.w / 2, y: BOARD.h / 2, s, r: Math.max(f.w, f.h) * 0.75 };
  }
  const ev = timelineEvents[stop - 1];
  const s = clamp(Math.min((f.w * 0.72) / CARD_W, (f.h * 0.78) / cardH), 0.5, 1.6);
  return { x: ev.x + CARD_W / 2, y: ev.y + cardH / 2, s, r: Math.max(CARD_W, cardH) * s * 0.85 };
}

function HeistPlan() {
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
    const wide = stage.querySelector(".timeline-spot-wide");
    const tight = stage.querySelector(".timeline-spot-tight");
    const fill = stage.querySelector(".timeline-rail-fill");
    let raf = 0;
    let shown = null;
    let m = null; // layout measured once per resize, never during scrolling
    let lastDraw = [];
    let lastActive = -1;
    let moving = false;

    /** Read the layout (expensive) only on load and resize. */
    const measure = () => {
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const f = frameOf(vw, vh);
      const heights = cardRefs.current.map((el) => el?.offsetHeight || 330);
      const cams = Array.from({ length: STOPS }, (_, stop) => cameraFor(stop, f, stop > 0 ? heights[stop - 1] : 0));
      const fx = f.x + f.w / 2;
      const fy = f.y + f.h / 2;
      // lamp + spotlight centre: set once here, not every frame
      stage.style.setProperty("--tl-fx", `${fx}px`);
      stage.style.setProperty("--tl-fy", `${fy}px`);
      stage.style.setProperty("--tl-r-wide", `${cams[0].r}px`);
      stage.style.setProperty("--tl-r-tight", `${cams[1].r}px`);
      m = {
        start: section.getBoundingClientRect().top + window.scrollY - top,
        range: Math.max(1, section.offsetHeight - stage.clientHeight),
        fx,
        fy,
        cams,
      };
    };

    const target = () => clamp((window.scrollY - m.start) / m.range, 0, 1) * (STOPS - 1);

    const render = (p) => {
      const i = Math.min(Math.floor(p), STOPS - 1);
      const t = smooth(clamp((p - i - 0.25) / 0.5, 0, 1)); // rest on each card, then glide
      const next = Math.min(i + 1, STOPS - 1);
      const a = m.cams[i];
      const b = m.cams[next];

      const dip = i > 0 && next !== i ? 1 - 0.18 * Math.sin(Math.PI * t) : 1; // step back between cards
      const s = lerp(a.s, b.s, t) * dip;
      board.style.transform = `translate3d(${m.fx - lerp(a.x, b.x, t) * s}px, ${m.fy - lerp(a.y, b.y, t) * s}px, 0) scale(${s})`;

      // spotlight: cross-fade the wide (overview) and tight (card) pools: opacity only
      const focus = i === 0 ? t : 1;
      tight.style.opacity = focus.toFixed(3);
      wide.style.opacity = (1 - focus).toFixed(3);
      if (fill) fill.style.transform = `scaleY(${(p / (STOPS - 1)).toFixed(4)})`;

      drawRefs.current.forEach((path, n) => {
        if (!path) return;
        const from = n + 1;
        const v = (1 - (i > from ? 1 : i === from ? t : 0)).toFixed(3);
        if (lastDraw[n] !== v) {
          path.style.strokeDashoffset = v;
          lastDraw[n] = v;
        }
      });

      const now = Math.round(p);
      if (now !== lastActive) {
        lastActive = now;
        setActive(now);
      }
    };

    const tick = () => {
      raf = 0;
      if (!m) measure();
      const goal = target();
      if (shown === null) shown = goal;
      shown += (goal - shown) * EASE;
      const settled = Math.abs(goal - shown) < 0.001;
      if (settled) shown = goal;
      if (moving === settled) {
        moving = !settled;
        stage.classList.toggle("is-moving", moving);
      }
      render(shown);
      if (!settled) raf = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Re-measure when the stage or the page really changes size (rotation,
    // images above loading in). Not on window "resize": phones fire that every
    // time the address bar slides, and the svh-sized stage doesn't change then.
    const remeasure = () => {
      m = null;
      schedule();
    };
    const ro = new ResizeObserver(remeasure);
    ro.observe(stage);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    document.fonts?.ready.then(remeasure);
    schedule();
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  /** Scroll the page so the camera lands on a stop. */
  const goTo = (stop) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const start = section.getBoundingClientRect().top + window.scrollY - top;
    const range = section.offsetHeight - stage.clientHeight;
    window.scrollTo({ top: start + (range * clamp(stop, 0, STOPS - 1)) / (STOPS - 1), behavior: "smooth" });
  };

  const item = active > 0 ? timelineEvents[active - 1] : planIntro;
  const next = timelineEvents[active]; // undefined on the last card

  return (
    <section
      ref={sectionRef}
      className="timeline-section"
      style={{ height: `calc(${(STOPS - 1) * 100}svh + 100svh - var(--nav-h))` }}
      aria-labelledby="timeline-heading"
    >
      <div ref={stageRef} className={`timeline-stage${active > 0 ? " is-focused" : ""}`}>
        <div ref={boardRef} className="timeline-board" style={{ width: BOARD.w, height: BOARD.h }}>
          <BoardDecor />
          <StringLayer drawRefs={drawRefs} />
          {timelineEvents.map((ev, n) => (
            <Polaroid
              key={ev.id}
              event={ev}
              isActive={active === n + 1}
              isPast={active > n + 1}
              onSelect={() => goTo(n + 1)}
              cardRef={(el) => {
                cardRefs.current[n] = el;
              }}
            />
          ))}
        </div>

        {/* lighting: lamp hangs above the framed area, everything else falls into shadow */}
        <div className="timeline-spotlight" aria-hidden="true">
          <span className="timeline-spot-wide" />
          <span className="timeline-spot-tight" />
        </div>
        <div className="timeline-lamp" aria-hidden="true">
          <span className="timeline-lamp-cord" />
          <span className="timeline-lamp-shade" />
          <span className="timeline-lamp-glow" />
        </div>

        <h2 id="timeline-heading" className="sr-only">
          Timeline: {planIntro.title}
        </h2>
        <p className={`timeline-hint${active === 0 ? " is-visible" : ""}`} aria-hidden="true">
          Scroll to follow the thread ↓
        </p>

        <nav className="timeline-rail" aria-label="Timeline steps">
          <span className="timeline-rail-track" aria-hidden="true">
            <span className="timeline-rail-fill" />
          </span>
          <ol>
            {[{ phase: "00", title: "The plan" }, ...timelineEvents].map((ev, stop) => (
              <li key={ev.phase}>
                <button
                  type="button"
                  className={`timeline-rail-step${stop === active ? " is-active" : ""}${stop < active ? " is-done" : ""}`}
                  aria-current={stop === active ? "step" : undefined}
                  onClick={() => goTo(stop)}
                >
                  <span className="timeline-rail-num">{ev.phase}</span>
                  <span className="timeline-rail-name">{ev.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <Dossier
          item={item}
          step={active}
          total={STOPS - 1}
          onPrev={() => goTo(active - 1)}
          onNext={() => goTo(active + 1)}
          nextLabel={next?.title}
        />
      </div>
    </section>
  );
}
