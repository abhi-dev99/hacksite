import { useCallback, useEffect, useRef, useState } from "react";
import IntroOverlay from "./components/IntroOverlay/IntroOverlay";
import SectionPreview from "./site/SectionPreview";
import Site from "./site/Site";

const EXIT_TRANSITION_MS = 910;
const REPLAY_FADE_MS = 400;

/**
 * Routing without a router library, using the URL's ?query:
 *
 *   /                    → Intro overlay + 900ms Vault-to-Home transition (#home)
 *   /?section=timeline   → ONE section on its own (for building/testing it)
 *   /?section            → list of all sections
 */
export default function App() {
  const params = new URLSearchParams(window.location.search);
  const isSectionPreview = params.has("section");

  const [introPhase, setIntroPhase] = useState(() => {
    if (isSectionPreview) return "hidden";
    return params.get("entered") === "1" ? "hidden" : "active";
  });

  const phaseTimerRef = useRef(0);

  useEffect(() => {
    return () => {
      clearTimeout(phaseTimerRef.current);
    };
  }, []);

  const handleEnterSite = useCallback(() => {
    setIntroPhase((prev) => {
      if (prev !== "active" && prev !== "entering") return prev;
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      const duration = reduced ? 40 : EXIT_TRANSITION_MS;
      window.scrollTo({ top: 0, behavior: "auto" });
      clearTimeout(phaseTimerRef.current);
      phaseTimerRef.current = window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
        setIntroPhase("hidden");
      }, duration);
      return "exiting";
    });
  }, []);

  const handleReplayIntro = useCallback(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const duration = reduced ? 40 : REPLAY_FADE_MS;
    clearTimeout(phaseTimerRef.current);
    setIntroPhase("entering");
    phaseTimerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
      setIntroPhase("active");
    }, duration);
  }, []);

  if (isSectionPreview) {
    return <SectionPreview id={params.get("section")} />;
  }

  return (
    <>
      {introPhase !== "hidden" && (
        <IntroOverlay phase={introPhase} onExitRequest={handleEnterSite} />
      )}
      <Site introPhase={introPhase} onReplayIntro={handleReplayIntro} />
    </>
  );
}
