import { ArrowLeft, ArrowRight } from "lucide-react";

const STATUS = {
  tba: "Date classified",
  pending: "Announcement pending",
  confirmed: "Confirmed",
};

/** When: the real date if set, otherwise an honest "classified" label. */
function whenOf(event) {
  if (!event.date) return STATUS[event.status] ?? STATUS.tba;
  return event.tentative ? `${event.date} (tentative)` : event.date;
}

/**
 * The dark case file beside the board. `item` is either an event or the
 * plan intro (for the overview). Re-keyed per step so it animates in.
 */
export default function Dossier({ item, step, total, onPrev, onNext, nextLabel }) {
  const isEvent = Boolean(item.phase);
  return (
    <aside className="timeline-dossier" aria-live="polite">
      <div className="timeline-dossier-inner" key={step}>
        <p className="timeline-dossier-kicker">
          <span className="timeline-dossier-bar" aria-hidden="true" />
          {isEvent ? whenOf(item) : item.kicker}
        </p>
        <h3 className="timeline-dossier-title">
          {isEvent && <span className="timeline-dossier-phase">{item.phase}</span>}
          <TitleWords text={item.title} />
        </h3>
        {isEvent && <p className="timeline-dossier-sub">{item.kicker}</p>}
        <p className="timeline-dossier-text">{item.summary}</p>

        {item.stages && (
          <ol className="timeline-dossier-stages">
            {item.stages.map((s, i) => (
              <li key={s}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        )}

        {item.chips && (
          <ul className="timeline-dossier-chips">
            {item.chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}

        {!isEvent && <p className="timeline-dossier-motto">{item.motto}</p>}
        {isEvent && item.status !== "confirmed" && (
          <span className="timeline-dossier-stamp" aria-hidden="true">
            {item.status === "pending" ? "Pendiente" : "Clasificado"}
          </span>
        )}
      </div>

      <div className="timeline-dossier-nav">
        <button type="button" onClick={onPrev} disabled={step === 0} aria-label="Previous step">
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <span className="timeline-dossier-count">
          {String(step).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <button type="button" onClick={onNext} disabled={step === total} className="timeline-dossier-next">
          {nextLabel ? (
            <>
              <span>Next: {nextLabel}</span> <ArrowRight size={16} aria-hidden="true" />
            </>
          ) : (
            <span>End of the plan</span>
          )}
        </button>
      </div>
    </aside>
  );
}

/** Title with its last word in the site's red box (like the Hero). */
function TitleWords({ text }) {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <>
      {words.length > 0 && `${words.join(" ")} `}
      <span className="timeline-dossier-red">{last}</span>
    </>
  );
}
