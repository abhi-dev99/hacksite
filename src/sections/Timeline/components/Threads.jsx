import { BOARD, boardDecor, timelineEvents, vaultLinks } from "../data/timelineData.js";
import { CARD_W } from "./BoardCard.jsx";

const pinOf = (ev) => ({ x: ev.x + CARD_W / 2, y: ev.y + 4 });

/** A string sagging between two pins (quadratic curve dipping down). */
function sagPath(a, b) {
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 + dist * 0.1;
  return `M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`;
}

/**
 * Red threads between consecutive events + dashed marker lines from the vault on the blueprint.
 * `drawRefs` receives the "drawn" paths so Timeline.jsx can animate them with scroll.
 */
export default function Threads({ drawRefs }) {
  const links = timelineEvents.slice(0, -1).map((ev, i) => sagPath(pinOf(ev), pinOf(timelineEvents[i + 1])));

  const vault = boardDecor.find((d) => d.type === "blueprint");
  const vaultPin = vault && { x: vault.x + vault.w / 2, y: vault.y + vault.h / 2 + 10 };
  const vaultPaths = vault
    ? vaultLinks
        .map((id) => timelineEvents.find((e) => e.id === id))
        .filter(Boolean)
        .map((ev) => {
          const p = pinOf(ev);
          return `M${vaultPin.x} ${vaultPin.y} L${p.x} ${p.y + 200}`;
        })
    : [];

  return (
    <svg className="timeline-threads" width={BOARD.w} height={BOARD.h} viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} aria-hidden="true">
      {vaultPaths.map((d) => (
        <path key={d} d={d} className="timeline-vault-link" />
      ))}
      {links.map((d, i) => (
        <g key={i}>
          <path d={d} className="timeline-thread-shadow" />
          <path d={d} className="timeline-thread-base" />
          <path
            d={d}
            className="timeline-thread-draw"
            pathLength="1"
            ref={(el) => {
              drawRefs.current[i] = el;
            }}
          />
        </g>
      ))}
    </svg>
  );
}
