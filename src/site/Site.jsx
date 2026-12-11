import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import SectionErrorBoundary from "../components/SectionErrorBoundary/SectionErrorBoundary";
import { sections } from "./sections";
import "./site.css";

/**
 * The full website: navbar, every registered section in order, footer.
 * Supports smooth Phase 2 scale-settle entry (400ms–900ms) from the Intro
 * overlay while keeping `transform: none` once hidden so sticky sections work.
 */
export default function Site({ introPhase = "hidden", onReplayIntro } = {}) {
  const shellClass =
    introPhase === "active"
      ? "site-shell is-waiting-intro"
      : introPhase === "exiting"
        ? "site-shell is-settling"
        : introPhase === "entering"
          ? "site-shell is-replaying"
          : "site-shell";

  return (
    <div className={shellClass}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {sections.map(({ id, Component }) => (
          <div
            key={id}
            id={id === "tracks" ? undefined : id}
            className={`site-section${id === "tracks" ? " site-section--tracks" : ""}`}
          >
            <SectionErrorBoundary name={id}>
              {id === "home" ? (
                <Component
                  onReplayIntro={onReplayIntro}
                  skipBlackCover={introPhase !== "hidden"}
                  isActive={introPhase === "exiting" || introPhase === "hidden"}
                />
              ) : (
                <Component />
              )}
            </SectionErrorBoundary>
          </div>
        ))}
      </main>
      <Footer />
    </div>
  );
}
