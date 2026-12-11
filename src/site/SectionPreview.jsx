import SectionErrorBoundary from "../components/SectionErrorBoundary/SectionErrorBoundary";
import { sections } from "./sections";
import "./site.css";

/**
 * Shows one section alone, e.g. /?section=timeline, so each team can
 * build and test their part without scrolling through the whole site.
 * With no/unknown id it lists every section.
 */
export default function SectionPreview({ id }) {
  const match = sections.find((s) => s.id === id);

  return (
    <>
      <nav className="dev-bar" aria-label="Developer preview">
        <span className="dev-bar__tag">Dev preview</span>
        <span className="dev-bar__name">{match ? match.label : "All sections"}</span>
        <a href="/">Full site</a>
        <a href="/?section">All sections</a>
      </nav>

      {match ? (
        <main>
          <div id={match.id === "tracks" ? undefined : match.id} className="site-section">
            <SectionErrorBoundary name={match.id}>
              <match.Component />
            </SectionErrorBoundary>
          </div>
        </main>
      ) : (
        <main className="dev-index">
          {id && <p className="dev-index__warn">No section with id “{id}”.</p>}
          <h1>Sections</h1>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`/?section=${s.id}`}>{s.label}</a>
                <code>?section={s.id}</code>
              </li>
            ))}
          </ul>
        </main>
      )}
    </>
  );
}
