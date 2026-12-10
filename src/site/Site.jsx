import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import SectionErrorBoundary from "../components/SectionErrorBoundary/SectionErrorBoundary";
import { sections } from "./sections";
import "./site.css";

/**
 * The full website: navbar, every registered section in order, footer.
 * Each section is wrapped in an error boundary, so one broken section
 * shows a warning instead of taking down the whole page.
 */
export default function Site() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {sections.map(({ id, Component }) => (
          <div key={id} id={id} className="site-section">
            <SectionErrorBoundary name={id}>
              <Component />
            </SectionErrorBoundary>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
