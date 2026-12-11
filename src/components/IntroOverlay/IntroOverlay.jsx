import { useEffect, useRef } from "react";
import { mountIntro } from "../../intro/main.mjs";

/**
 * Full-screen 4-scene cinematic intro overlay.
 * Locks page scroll while active/transitioning, pushes the trophy vault
 * forward into an obsidian/crimson veil on exit, and supports a 400ms
 * obsidian crossfade when replaying from #home.
 */
export default function IntroOverlay({ phase = "active", onExitRequest }) {
  const containerRef = useRef(null);
  const onExitRef = useRef(onExitRequest);

  useEffect(() => {
    onExitRef.current = onExitRequest;
  }, [onExitRequest]);

  useEffect(() => {
    document.body.classList.add("intro-locked");
    return () => {
      document.body.classList.remove("intro-locked");
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    return mountIntro(el, {
      onEnterSite: () => onExitRef.current?.(),
    });
  }, []);

  const phaseClass =
    phase === "exiting"
      ? " is-exiting"
      : phase === "entering"
        ? " is-entering"
        : " is-active";

  return (
    <div
      className={`intro-overlay-root${phaseClass}`}
      role="dialog"
      aria-modal="true"
      aria-label="Code Heist cinematic intro"
    >
      <div ref={containerRef} className="intro-app" />
      <div className="intro-overlay-veil" aria-hidden="true" />
    </div>
  );
}
