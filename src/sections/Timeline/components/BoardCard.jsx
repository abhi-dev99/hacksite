import { CalendarDays, Clock } from "lucide-react";
import SceneArt from "./SceneArt.jsx";

export const CARD_W = 260;

/** The picture on a card: a real photo if `image` is set, otherwise drawn art. */
function Picture({ event, className }) {
  return event.image ? (
    <img className={`timeline-art ${className ?? ""}`} src={event.image} alt="" loading="lazy" />
  ) : (
    <SceneArt icon={event.icon} className={className} />
  );
}

function When({ event }) {
  return (
    <p className="timeline-when">
      <CalendarDays size={13} aria-hidden="true" />
      <span>
        <span className="sr-only">Date: </span>
        {event.date}
      </span>
      <Clock size={13} aria-hidden="true" />
      <span>
        <span className="sr-only">Time: </span>
        {event.time}
      </span>
    </p>
  );
}

/* ── variant 1: polaroid ─────────────────────────────────── */
function Polaroid({ event }) {
  return (
    <div className="timeline-polaroid">
      <div className="timeline-photo">
        <Picture event={event} />
        <span className="timeline-stamp">{event.codename}</span>
        <span className="timeline-photo-tag">PHASE {event.phase}</span>
      </div>
      <div className="timeline-caption">
        <p className="timeline-meta">
          {event.phase} · {event.subtitle}
        </p>
        <h3 className="timeline-title">{event.title}</h3>
        <When event={event} />
        <p className="timeline-desc">{event.description}</p>
      </div>
      {event.scribble && <span className="timeline-scribble">{event.scribble}</span>}
    </div>
  );
}

/* ── variant 2: manila case file ─────────────────────────── */
function Dossier({ event }) {
  return (
    <div className="timeline-dossier">
      <span className="timeline-dossier-tab">FILE {event.phase}</span>
      <div className="timeline-dossier-top">
        <div className="timeline-dossier-photo">
          <Picture event={event} />
          <span className="timeline-clip-metal" aria-hidden="true" />
        </div>
        <dl className="timeline-dossier-fields">
          <dt>Codename</dt>
          <dd>{event.codename}</dd>
          <dt>Phase</dt>
          <dd>{event.phase} / 08</dd>
          <dt>Status</dt>
          <dd className="timeline-redact">PENDING</dd>
        </dl>
      </div>
      <h3 className="timeline-dossier-title">{event.title}</h3>
      <p className="timeline-meta">{event.subtitle}</p>
      <When event={event} />
      <p className="timeline-desc timeline-type">{event.description}</p>
      <span className="timeline-confidential" aria-hidden="true">
        Classified
      </span>
      {event.scribble && <span className="timeline-scribble">{event.scribble}</span>}
    </div>
  );
}

/* ── variant 3: newspaper clipping ───────────────────────── */
function Clipping({ event }) {
  return (
    <div className="timeline-clipping">
      <p className="timeline-clip-mast">
        <span>The Daily Leak</span>
        <span>Phase {event.phase} · Edition TBA</span>
      </p>
      <h3 className="timeline-clip-head">{event.title}</h3>
      <p className="timeline-clip-sub">{event.subtitle}</p>
      <div className="timeline-clip-photo">
        <Picture event={event} />
      </div>
      <p className="timeline-clip-body">{event.description}</p>
      <When event={event} />
      <svg className="timeline-clip-ring" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M14 32 C 20 6, 180 2, 190 26 C 198 50, 40 60, 12 40 C 0 30, 30 12, 60 10" />
      </svg>
      {event.scribble && <span className="timeline-scribble">{event.scribble}</span>}
    </div>
  );
}

const VARIANTS = { polaroid: Polaroid, dossier: Dossier, clipping: Clipping };

/**
 * One event on the board + its sticky note of details.
 * mode "board": absolutely placed at event.x / event.y on the planning wall.
 * mode "list":  normal flow (used by the reduced-motion version).
 */
export default function BoardCard({ event, mode = "board", isActive = false, onSelect, cardRef }) {
  const Variant = VARIANTS[event.variant] ?? Polaroid;
  const style =
    mode === "board"
      ? { left: event.x, top: event.y, width: CARD_W, "--tilt": `${event.tilt}deg` }
      : { "--tilt": `${event.tilt / 2}deg` };

  return (
    <article
      ref={cardRef}
      className={`timeline-card timeline-card--${mode} timeline-v-${event.variant ?? "polaroid"}${isActive ? " is-active" : ""}`}
      style={style}
      onClick={onSelect}
      aria-current={isActive ? "step" : undefined}
    >
      {event.fastener === "tape" ? (
        <span className="timeline-tape" aria-hidden="true" />
      ) : (
        <span className="timeline-pin" aria-hidden="true" />
      )}

      <div className="timeline-card-body">
        <Variant event={event} />
      </div>

      {event.details?.length > 0 && (
        <aside className="timeline-note" aria-label={`${event.title} details`}>
          <ul>
            {event.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
