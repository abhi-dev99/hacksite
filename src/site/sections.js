/**
 * ─────────────────────────────────────────────────────────────
 *  SECTION REGISTRY — the order of the website, top to bottom
 * ─────────────────────────────────────────────────────────────
 *  This is the ONLY shared file a section team might touch, and only
 *  to add a brand-new section. Everything else lives in
 *  src/sections/<YourSection>/.
 *
 *  id        → page anchor (#timeline) and preview URL (?section=timeline).
 *              Lowercase, no spaces.
 *  label     → text shown in the navbar
 *  nav       → false hides it from the navbar (e.g. the hero)
 *  Component → the section's default export
 */

import Hero from "../sections/Hero/Hero";
import About from "../sections/About/About";
import Challenges from "../sections/Challenges/Challenges";
import Timeline from "../sections/Timeline/Timeline";
import Prizes from "../sections/Prizes/Prizes";
import Sponsors from "../sections/Sponsors/Sponsors";
import Team from "../sections/Team/Team";
import FAQ from "../sections/FAQ/FAQ";

export const sections = [
  { id: "home", label: "Home", nav: false, Component: Hero },
  { id: "about", label: "About", Component: About },
  { id: "challenges", label: "Challenges", Component: Challenges },
  { id: "timeline", label: "Timeline", Component: Timeline },
  { id: "prizes", label: "Prizes", Component: Prizes },
  { id: "sponsors", label: "Sponsors", Component: Sponsors },
  { id: "team", label: "Team", Component: Team },
  { id: "faq", label: "FAQ", Component: FAQ },
];
