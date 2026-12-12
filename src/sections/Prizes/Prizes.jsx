import { useReducedMotion } from "framer-motion";
import TheLoot from "./TheLoot.jsx";
import "../About/AboutPage.css";
import "./Prizes.css";

/**
 * THE LOOT section  →  appears at #prizes, preview at /?section=prizes
 * From the "ABOUT US" build. Shares its styles with About (../About/AboutPage.css,
 * all scoped under .aboutpg). Never publish prize amounts until confirmed.
 */
export default function Prizes() {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <div className="aboutpg">
      <TheLoot reducedMotion={reducedMotion} />
    </div>
  );
}
