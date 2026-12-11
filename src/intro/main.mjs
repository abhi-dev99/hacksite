import "./intro.css";
import { CAPTIONS_ENABLED, computeTotalTransitionTime, scenes } from "./manifest.mjs";
import { createPlayer } from "./player.mjs";
import { createHud } from "./hud.mjs";
import { createGestures } from "./gestures.mjs";
import { createController } from "./controller.mjs";

/**
 * Mounts the full 8-scene intro engine inside `appRoot`.
 * Returns a cleanup function so it can run seamlessly inside React (`IntroOverlay`)
 * or standalone on `/intro.html`.
 */
export function mountIntro(appRoot, { onEnterSite } = {}) {
  if (!appRoot || scenes.length === 0) return () => {};

  appRoot.replaceChildren();

  let controller;
  let exited = false;

  const enterSite = () => {
    if (exited) return;
    exited = true;
    if (typeof onEnterSite === "function") {
      onEnterSite();
    } else {
      window.location.assign("/?entered=1");
    }
  };

  const player = createPlayer(appRoot, {
    onMutedFallback: (isMuted) => controller?.setMuted(isMuted),
  });

  const hud = createHud(appRoot, scenes, {
    captionsEnabled: CAPTIONS_ENABLED,
    onPrev: () => controller?.previous(performance.now()),
    onNext: () => controller?.next(performance.now(), { bypassFinaleGuard: true }),
    onSelectScene: (idx) => controller?.goTo(idx, performance.now()),
    onToggleSound: () => controller?.toggleSound(),
    onSkip: enterSite,
    onJoin: enterSite,
  });

  controller = createController({ scenes, player, hud, onFinaleNext: enterSite });

  const gestures = createGestures(appRoot, (action, gestureTime) => {
    if (action === "next") {
      void controller.next(gestureTime);
    } else if (action === "previous") {
      void controller.previous(gestureTime);
    }
  });

  const preloadHeroImages = () => {
    const narrow = window.matchMedia?.("(max-width: 699px)")?.matches;
    const urls = narrow
      ? ["/media/hero/hero-backdrop-sm.webp", "/media/hero/hero-figures-sm.webp"]
      : ["/media/hero/hero-backdrop.webp", "/media/hero/hero-figures.webp"];

    for (const url of urls) {
      try {
        const img = new Image();
        img.src = url;
        img.decode?.().catch(() => {});
      } catch {
        // Never block intro on preload failure
      }
    }
  };

  void controller.start().then(() => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(preloadHeroImages, { timeout: 2000 });
    } else {
      setTimeout(preloadHeroImages, 1500);
    }
  });
  void computeTotalTransitionTime(scenes);

  return () => {
    gestures.destroy();
    hud.destroy();
    player.destroy();
    appRoot.replaceChildren();
  };
}

// Standalone entry point for /intro.html
if (typeof document !== "undefined") {
  const standaloneRoot = document.getElementById("intro-app");
  if (standaloneRoot) {
    const destroy = mountIntro(standaloneRoot);
    window.addEventListener("beforeunload", destroy);
  }
}
