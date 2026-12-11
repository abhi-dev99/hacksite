/**
 * Intro state machine: manages current scene index and holding/transitioning state,
 * wiring user gestures and HUD controls to the double-buffered player.
 */
export function createController({ scenes, player, hud, onFinaleNext } = {}) {
  let currentIndex = 0;
  let state = "holding"; // "holding" | "transitioning"
  let muted = true;

  const hasNextFrom = (index) => index + 1 < scenes.length;
  const isLastIndex = (index) => index >= scenes.length - 1;

  const start = async () => {
    const first = scenes[0];
    if (!first) return;
    state = "holding";
    hud.updateScene(0, first, { busy: false });
    await player.showHold(first, 0, {
      armNextTransition: hasNextFrom(0),
      seamlessLoop: !hasNextFrom(0),
    });
    hud.scheduleCaptions(first);
  };

  const next = async (gestureTime = performance.now()) => {
    if (state === "transitioning") return;

    if (currentIndex >= scenes.length - 1) {
      if (scenes[currentIndex]?.finale && typeof onFinaleNext === "function") {
        onFinaleNext();
      } else if (scenes[currentIndex]?.finale) {
        console.info("finale: no further action yet");
      } else {
        console.info("no further scenes added yet");
      }
      return;
    }

    const fromScene = scenes[currentIndex];
    const targetIndex = currentIndex + 1;
    const toScene = scenes[targetIndex];
    const armAfter = hasNextFrom(targetIndex);

    state = "transitioning";
    hud.clearCaptions();
    // Sync HUD immediately when forward transition starts
    hud.updateScene(targetIndex, toScene, { busy: true });

    await player.playTransition(fromScene, toScene, {
      gestureTime,
      armNextTransition: armAfter,
      isLastTarget: isLastIndex(targetIndex),
    });

    currentIndex = targetIndex;
    state = "holding";
    hud.updateScene(currentIndex, toScene, { busy: false });
    hud.scheduleCaptions(toScene);
  };

  const previous = async (gestureTime = performance.now()) => {
    if (state === "transitioning") return;
    if (currentIndex <= 0) return;

    const fromScene = scenes[currentIndex];
    const targetIndex = currentIndex - 1;
    const targetScene = scenes[targetIndex];

    state = "transitioning";
    hud.clearCaptions();
    // Sync HUD immediately when backward transition starts
    hud.updateScene(targetIndex, targetScene, { busy: true });

    await player.showHold(targetScene, 500, {
      gestureTime,
      direction: "backward",
      fromScene,
      armNextTransition: hasNextFrom(targetIndex),
      seamlessLoop: !hasNextFrom(targetIndex),
    });

    currentIndex = targetIndex;
    state = "holding";
    hud.updateScene(currentIndex, targetScene, { busy: false });
    hud.scheduleCaptions(targetScene);
  };

  const toggleSound = () => {
    muted = !muted;
    player.setMuted(muted);
    hud.setSoundState(muted);
  };

  const setMuted = (nextMuted) => {
    muted = Boolean(nextMuted);
    player.setMuted(muted);
    hud.setSoundState(muted);
  };

  return {
    start,
    next,
    previous,
    toggleSound,
    setMuted,
    getState: () => ({ currentIndex, state, muted }),
  };
}
