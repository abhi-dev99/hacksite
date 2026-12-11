import { SCENES } from "../data/scenes.js";

export const CAPTIONS_ENABLED = true;

export const scenes = SCENES;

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
