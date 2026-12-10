import { timelineEvents } from "../data/timelineData.js";
import BoardCard from "./BoardCard.jsx";
import { SceneDefs } from "./SceneArt.jsx";
import "../Timeline.css";

/** Reduced-motion version: same cards, pinned in a simple grid, no pan/zoom. */
export default function TimelineList() {
  return (
    <section className="timeline-list" aria-labelledby="timeline-list-heading">
      <SceneDefs />
      <div className="timeline-list-board">
        <p className="timeline-hud-kicker">04 · The schedule</p>
        <h2 id="timeline-list-heading" className="timeline-list-title">
          The Plan <small>Timeline · dates TBA</small>
        </h2>
        <ol className="timeline-list-grid">
          {timelineEvents.map((ev) => (
            <li key={ev.id}>
              <BoardCard event={ev} mode="list" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
