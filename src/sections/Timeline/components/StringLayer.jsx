import { BOARD, timelineEvents } from "../data/timelineData.js";
import { CARD_W } from "./Polaroid.jsx";

const pinOf = (ev) => ({ x: ev.x + CARD_W / 2, y: ev.y + 6 });

/** Red string sagging between two pins. */
function sag(a, b) {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  return `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + d * 0.12} ${b.x} ${b.y}`;
}

/** Strings between consecutive events. `drawRefs` lets Timeline.jsx draw them with scroll. */
export default function StringLayer({ drawRefs }) {
  return (
    <svg className="timeline-strings" width={BOARD.w} height={BOARD.h} viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} aria-hidden="true">
      {timelineEvents.slice(0, -1).map((ev, i) => {
        const d = sag(pinOf(ev), pinOf(timelineEvents[i + 1]));
        return (
          <g key={ev.id}>
            <path d={d} className="timeline-string-shadow" />
            <path d={d} className="timeline-string-ghost" />
            <path
              d={d}
              className="timeline-string"
              pathLength="1"
              ref={(el) => {
                drawRefs.current[i] = el;
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
