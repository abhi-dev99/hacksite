/**
 * Intro state machine: manages current scene index, text fade-out/reveal timing,
 * and holding/transitioning state across all 8 scenes.
 */
export function createController({ scenes, player, hud, onFinaleNext } = {}) {
  let currentIndex = 0;
  let state = "holding"; // "holding" | "transitioning"
  let muted = true;
  let finaleEnteredAt = 0;

  const FINALE_SCROLL_GUARD_MS = 2400;

  const hasTransitionFrom = (index) => Boolean(scenes[index]?.transition);
  const isLastIndex = (index) => index >= scenes.length - 1;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const start = async () => {
    const first = scenes[0];
    if (!first) return;
    currentIndex = 0;
    state = "holding";
    hud.updateScene(0, first, { busy: false });
    await player.showHold(first, 0, {
      armNextTransition: hasTransitionFrom(0),
      seamlessLoop: !hasTransitionFrom(0) && !first.finale,
    });
    hud.scheduleCaptions(first);
  };

  const next = async (gestureTime = performance.now(), { bypassFinaleGuard = false } = {}) => {
    if (state === "transitioning") return;

    if (currentIndex >= scenes.length - 1) {
      if (scenes[currentIndex]?.finale && typeof onFinaleNext === "function") {
        if (!bypassFinaleGuard && performance.now() - finaleEnteredAt < FINALE_SCROLL_GUARD_MS) {
          return;
        }
        onFinaleNext();
      }
      return;
    }

    const fromScene = scenes[currentIndex];
    const targetIndex = currentIndex + 1;
    const toScene = scenes[targetIndex];
    const armAfter = hasTransitionFrom(targetIndex);
    const sameHold =
      !fromScene.transition &&
      Boolean(fromScene.hold) &&
      fromScene.hold === toScene.hold &&
      !toScene.finale;

    state = "transitioning";
    hud.clearCaptions();
    hud.updateScene(targetIndex, toScene, { busy: true });

    if (sameHold) {
      // Wait for outgoing text fade-out (~250ms) while keeping the continuous hold video playing
      await wait(250);
      await player.continueHold(toScene, {
        armNextTransition: armAfter,
        seamlessLoop: !armAfter && !toScene.finale,
      });
      currentIndex = targetIndex;
      state = "holding";
      hud.updateScene(currentIndex, toScene, { busy: false });
      hud.scheduleCaptions(toScene);
      return;
    }

    let revealedEarly = false;

    await Promise.all([
      wait(250),
      player.playTransition(fromScene, toScene, {
        gestureTime,
        armNextTransition: armAfter,
        isLastTarget: isLastIndex(targetIndex),
        onRevealProgress: () => {
          if (revealedEarly) return;
          revealedEarly = true;
          currentIndex = targetIndex;
          if (toScene?.finale) {
            state = "holding";
            finaleEnteredAt = performance.now();
            hud.updateScene(currentIndex, toScene, { busy: false });
          } else {
            hud.updateScene(currentIndex, toScene, { busy: true });
          }
          hud.scheduleCaptions(toScene, { delayMs: 0 });
        },
      }),
    ]);

    currentIndex = targetIndex;
    state = "holding";
    if (toScene?.finale && !revealedEarly) {
      finaleEnteredAt = performance.now();
    }
    hud.updateScene(currentIndex, toScene, { busy: false });
    if (!revealedEarly) {
      hud.scheduleCaptions(toScene, { delayMs: toScene?.finale ? 180 : 380 });
    }
  };

  const previous = async (gestureTime = performance.now()) => {
    if (state === "transitioning") return;
    if (currentIndex <= 0) return;

    const fromScene = scenes[currentIndex];
    const targetIndex = currentIndex - 1;
    const targetScene = scenes[targetIndex];
    const armAfter = hasTransitionFrom(targetIndex);
    const sameHold =
      Boolean(fromScene.hold) &&
      fromScene.hold === targetScene.hold &&
      !fromScene.finale &&
      !targetScene.finale;

    state = "transitioning";
    hud.clearCaptions();
    hud.updateScene(targetIndex, targetScene, { busy: true });

    if (sameHold) {
      await wait(250);
      await player.continueHold(targetScene, {
        armNextTransition: armAfter,
        seamlessLoop: !armAfter && !targetScene.finale,
      });
    } else {
      await Promise.all([
        wait(250),
        player.showHold(targetScene, 420, {
          gestureTime,
          direction: "backward",
          fromScene,
          armNextTransition: armAfter,
          seamlessLoop: !armAfter && !targetScene.finale,
        }),
      ]);
    }

    currentIndex = targetIndex;
    state = "holding";
    hud.updateScene(currentIndex, targetScene, { busy: false });
    hud.scheduleCaptions(targetScene);
  };

  const goTo = async (targetIndex, gestureTime = performance.now()) => {
    if (state === "transitioning") return;
    if (targetIndex < 0 || targetIndex >= scenes.length) return;
    if (targetIndex === currentIndex) return;

    if (targetIndex === currentIndex + 1) {
      await next(gestureTime);
      return;
    }
    if (targetIndex === currentIndex - 1) {
      await previous(gestureTime);
      return;
    }

    const fromScene = scenes[currentIndex];
    const targetScene = scenes[targetIndex];
    const armAfter = hasTransitionFrom(targetIndex);
    const sameHold =
      Boolean(fromScene.hold) &&
      fromScene.hold === targetScene.hold &&
      !fromScene.finale &&
      !targetScene.finale;

    state = "transitioning";
    hud.clearCaptions();
    hud.updateScene(targetIndex, targetScene, { busy: true });

    if (sameHold) {
      await wait(250);
      await player.continueHold(targetScene, {
        armNextTransition: armAfter,
        seamlessLoop: !armAfter && !targetScene.finale,
      });
    } else {
      await Promise.all([
        wait(250),
        player.showHold(targetScene, 360, {
          gestureTime,
          direction: targetIndex > currentIndex ? "jump:forward" : "jump:backward",
          fromScene,
          armNextTransition: armAfter,
          seamlessLoop: !armAfter && !targetScene.finale,
        }),
      ]);
    }

    currentIndex = targetIndex;
    state = "holding";
    if (targetScene?.finale) {
      finaleEnteredAt = performance.now();
    }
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
    goTo,
    toggleSound,
    setMuted,
    getState: () => ({ currentIndex, state, muted }),
  };
}
