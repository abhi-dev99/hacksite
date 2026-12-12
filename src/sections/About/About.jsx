import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import AboutOperation from "./components/AboutOperation.jsx";
import CashReveal from "./components/CashReveal.jsx";
import "./AboutPage.css";
import "./About.css";

/**
 * ABOUT THE OPERATION section  →  appears at #about, preview at /?section=about
 * From the "ABOUT US" build: a bundle of cash hangs on a red string; clicking
 * it drops the cash and reveals the About content. Once revealed it stays
 * revealed for the browser session (?replay=1 shows the cash again).
 *
 * Styles in AboutPage.css are shared with the Prizes and Team sections and
 * are all scoped under .aboutpg.
 */
const SESSION_KEY = "codeheist_about_revealed";

function initiallyRevealed() {
  if (typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).get("replay") === "1") {
      window.sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    return window.sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false; // storage blocked (private mode): just show the cash again
  }
}

export default function About() {
  const reducedMotion = Boolean(useReducedMotion());
  const [revealed, setRevealed] = useState(initiallyRevealed);

  const onRevealComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      /* ignore */
    }
    setRevealed(true);
  }, []);

  return (
    <div className="aboutpg">
      {revealed ? (
        <AboutOperation isRevealed reducedMotion={reducedMotion} />
      ) : (
        <CashReveal onRevealComplete={onRevealComplete} reducedMotion={reducedMotion} />
      )}
    </div>
  );
}
