import "./intro.css";
import { CAPTIONS_ENABLED, computeTotalTransitionTime, scenes } from "./manifest.mjs";
import { createPlayer } from "./player.mjs";
import { createHud } from "./hud.mjs";
import { createGestures } from "./gestures.mjs";
import { createController } from "./controller.mjs";

const appRoot = document.getElementById("intro-app");

if (appRoot && scenes.length > 0) {
  let controller;

  const enterSite = () => {
    try {
      sessionStorage.setItem("vaultIntroEntered", "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.location.assign("/");
  };

  const hud = createHud(appRoot, scenes, {
    captionsEnabled: CAPTIONS_ENABLED,
    onPrev: () => controller?.previous(performance.now()),
    onNext: () => controller?.next(performance.now()),
    onToggleSound: () => controller?.toggleSound(),
    onSkip: enterSite,
  });

  const player = createPlayer(appRoot, {
    onMutedFallback: (isMuted) => controller?.setMuted(isMuted),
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

  window.addEventListener("beforeunload", () => {
    gestures.destroy();
    hud.destroy();
    player.destroy();
  });
}
