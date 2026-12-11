/**
 * Temporary toggle to hide all scene caption overlays while retaining copy.
 */
export const CAPTIONS_ENABLED = false;

/**
 * Manifest driving the cinematic vault intro.
 * Scenes are appended in display order; HUD totals, preloading, and
 * controller navigation derive directly from this array.
 */
export const scenes = [
  {
    id: "01",
    title: "Bank Exterior",
    hold: "/media/stills/scene-01-bank-exterior-still.mp4",
    transition: "/media/videos/scene-01-bank-exterior.mp4",
    poster: "/media/posters/scene-01-bank-exterior.jpg",
    transitionRate: 1,
    captions: ["VIT × CCWE PRESENT", "CODE HEIST", "Scroll to infiltrate"],
  },
  {
    id: "02",
    title: "The Encounter",
    hold: "/media/stills/scene-02-the-encounter-still.mp4",
    transition: "/media/videos/scene-02-the-encounter.mp4",
    poster: "/media/posters/scene-02-the-encounter.jpg",
    transitionRate: 1,
    captions: [],
  },
  {
    id: "03",
    title: "Masked Operatives",
    hold: "/media/stills/scene-03-masked-operatives-still.mp4",
    transition: "/media/videos/scene-03-to-04-vault.mp4",
    poster: "/media/posters/scene-03-masked-operatives.jpg",
    transitionRate: 1,
    captions: ["TWO APPROACHES. ONE MISSION."],
  },
  {
    id: "04",
    title: "The Vault",
    finale: true,
    hold: null,
    transition: null,
    poster: "/media/posters/scene-04-the-vault.jpg",
    transitionRate: 1,
    captions: [],
  },
];

/**
 * Probe metadata for a single video URL without throwing.
 * Resolves to duration in seconds (0 if unavailable).
 */
function probeVideoDuration(src) {
  if (!src || typeof document === "undefined") {
    return Promise.resolve(0);
  }

  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    let settled = false;

    const finish = (duration) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      video.removeEventListener("loadedmetadata", onLoaded);
      video.removeEventListener("error", onError);
      video.removeAttribute("src");
      video.load();
      resolve(Number.isFinite(duration) && duration > 0 ? duration : 0);
    };

    const onLoaded = () => finish(video.duration);
    const onError = () => finish(0);
    const timer = setTimeout(() => finish(0), 10000);

    video.addEventListener("loadedmetadata", onLoaded);
    video.addEventListener("error", onError);
    video.src = src;
  });
}

/**
 * Compute total transition time = sum(clip duration / transitionRate)
 * once transition clip metadata loads. Logs the result in dev mode.
 */
export async function computeTotalTransitionTime(sceneList = scenes) {
  const perScene = await Promise.all(
    sceneList.map(async (scene) => {
      const rate = scene.transitionRate > 0 ? scene.transitionRate : 1;
      const duration = await probeVideoDuration(scene.transition);
      return {
        id: scene.id,
        title: scene.title,
        duration,
        transitionRate: rate,
        effectiveDuration: duration / rate,
      };
    }),
  );

  const totalSeconds = perScene.reduce((sum, item) => sum + item.effectiveDuration, 0);

  if (import.meta.env?.DEV) {
    console.info(
      `[intro] total transition time: ${totalSeconds.toFixed(2)}s across ${sceneList.length} scenes`,
      perScene,
    );
  }

  return { totalSeconds, perScene };
}
