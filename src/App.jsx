import Site from "./site/Site";
import SectionPreview from "./site/SectionPreview";

/**
 * Routing without a router library, using the URL's ?query:
 *
 *   /                    → the full website
 *   /?section=timeline   → ONE section on its own (for building/testing it)
 *   /?section            → list of all sections
 *
 * Section anchors (#about, #timeline) keep working for in-page navigation.
 */
export default function App() {
  const params = new URLSearchParams(window.location.search);

  if (params.has("section")) {
    return <SectionPreview id={params.get("section")} />;
  }

  return <Site />;
}
