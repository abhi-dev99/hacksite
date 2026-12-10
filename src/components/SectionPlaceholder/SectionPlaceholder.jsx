import "./SectionPlaceholder.css";

/**
 * Temporary stand-in for a section that hasn't been built yet.
 * Section teams: delete the <SectionPlaceholder /> from your file and
 * write your own markup instead.
 */
export default function SectionPlaceholder({ number, title, folder, brief, ideas = [] }) {
  return (
    <section className="ph" aria-label={`${title} (placeholder)`}>
      <div className="ph__inner">
        <p className="ph__meta">
          <span>Section {number}</span>
          <span className="ph__badge">Placeholder</span>
        </p>
        <h2 className="ph__title">{title}</h2>
        <p className="ph__brief">{brief}</p>
        {ideas.length > 0 && (
          <ul className="ph__ideas">
            {ideas.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
        <p className="ph__path">
          Edit <code>src/sections/{folder}/</code>
        </p>
      </div>
    </section>
  );
}
