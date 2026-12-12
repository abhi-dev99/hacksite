export const CARD_W = 300;

/** A photo pinned to the board. Clicking it moves the camera to it. */
export default function Polaroid({ event, isActive, isPast, onSelect, cardRef }) {
  return (
    <button
      ref={cardRef}
      type="button"
      className={`timeline-polaroid${isActive ? " is-active" : ""}${isPast ? " is-past" : ""}`}
      style={{ left: event.x, top: event.y, width: CARD_W, "--tilt": `${event.tilt}deg` }}
      onClick={onSelect}
      aria-label={`${event.phase}: ${event.title}`}
      aria-current={isActive ? "step" : undefined}
      tabIndex={-1} /* keyboard users use the step list; avoids tabbing into a moving board */
    >
      <span className="timeline-pin" aria-hidden="true" />
      <span className="timeline-polaroid-photo">
        <img src={event.photo} alt="" loading="lazy" decoding="async" />
        <span className="timeline-polaroid-stamp">{event.codename}</span>
      </span>
      <span className="timeline-polaroid-caption">
        <span className="timeline-polaroid-kicker">
          {event.phase} · {event.kicker}
        </span>
        <span className="timeline-polaroid-title">{event.title}</span>
      </span>
    </button>
  );
}
