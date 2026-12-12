import { planIntro, timelineEvents } from "../data/timelineData.js";

const STATUS = { tba: "Date classified", pending: "Announcement pending", confirmed: "Confirmed" };
const whenOf = (ev) => (ev.date ? (ev.tentative ? `${ev.date} (tentative)` : ev.date) : STATUS[ev.status]);

/** Reduced-motion version: the same plan as a simple list, no pan or zoom. */
export default function TimelineList() {
  return (
    <section className="timeline-list" aria-labelledby="timeline-list-heading">
      <header className="timeline-list-head">
        <p className="timeline-kicker">{planIntro.kicker}</p>
        <h2 id="timeline-list-heading" className="timeline-list-title">
          {planIntro.title}
        </h2>
        <p className="timeline-list-intro">{planIntro.summary}</p>
      </header>
      <ol className="timeline-list-items">
        {timelineEvents.map((ev) => (
          <li key={ev.id} className="timeline-list-item">
            <figure className="timeline-list-photo" style={{ "--tilt": `${ev.tilt / 2}deg` }}>
              <img src={ev.photo} alt="" loading="lazy" />
              <figcaption>{ev.codename}</figcaption>
            </figure>
            <div className="timeline-list-body">
              <p className="timeline-dossier-kicker">
                <span className="timeline-dossier-bar" aria-hidden="true" />
                {whenOf(ev)}
              </p>
              <h3 className="timeline-dossier-title">
                <span className="timeline-dossier-phase">{ev.phase}</span>
                {ev.title}
              </h3>
              <p className="timeline-dossier-sub">{ev.kicker}</p>
              <p className="timeline-dossier-text">{ev.summary}</p>
              {ev.stages && (
                <ol className="timeline-dossier-stages">
                  {ev.stages.map((s, i) => (
                    <li key={s}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
