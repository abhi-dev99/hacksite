/**
 * Double-buffered HTML5 <video> player with single-decode scheduling:
 * - Arms the current scene's transition clip paused at t=0 while holding.
 * - Starts armed transitions immediately (~150ms opacity crossfade).
 * - Primes the next hold paused on frame 0, wakes it at -400ms, and
 *   crossfades over ~250ms starting ~250ms before clip end.
 * - Uses requestVideoFrameCallback (rAF fallback), never timeupdate.
 */
export function createPlayer(rootElement, { onMutedFallback } = {}) {
  const debugEnabled =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("debug") === "1";

  const stage = document.createElement("div");
  stage.className = "intro-stage";

  const stageMedia = document.createElement("div");
  stageMedia.className = "intro-stage-media";

  const posterLayer = document.createElement("div");
  posterLayer.className = "intro-poster-layer";
  const posterImg = document.createElement("img");
  posterImg.className = "intro-poster-img";
  posterImg.alt = "";
  posterImg.decoding = "async";
  posterLayer.appendChild(posterImg);

  const createSlot = () => {
    const video = document.createElement("video");
    video.className = "intro-video";
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.playbackRate = 1;
    video.preload = "auto";
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("disablepictureinpicture", "");
    return video;
  };

  const slotA = createSlot();
  const slotB = createSlot();

  stageMedia.append(posterLayer, slotA, slotB);

  const finaleAmbientGlow = document.createElement("div");
  finaleAmbientGlow.className = "intro-finale-ambient-glow";
  finaleAmbientGlow.setAttribute("aria-hidden", "true");

  const finaleMotes = document.createElement("div");
  finaleMotes.className = "intro-finale-motes";
  finaleMotes.setAttribute("aria-hidden", "true");
  const MOTE_CONFIGS = [
    { x: "18%", y: "78%", size: 3, dur: "6.4s", delay: "0s" },
    { x: "23%", y: "66%", size: 2, dur: "7.8s", delay: "1.1s" },
    { x: "28%", y: "84%", size: 3, dur: "5.8s", delay: "0.4s" },
    { x: "32%", y: "58%", size: 2, dur: "7.2s", delay: "2.3s" },
    { x: "36%", y: "74%", size: 3, dur: "6.5s", delay: "0.9s" },
    { x: "40%", y: "62%", size: 2, dur: "8.2s", delay: "2.0s" },
    { x: "44%", y: "82%", size: 4, dur: "6.9s", delay: "0.8s" },
    { x: "47%", y: "70%", size: 2, dur: "7.4s", delay: "1.7s" },
    { x: "50%", y: "86%", size: 3, dur: "6.1s", delay: "0.3s" },
    { x: "53%", y: "60%", size: 2, dur: "7.9s", delay: "2.4s" },
    { x: "56%", y: "76%", size: 3, dur: "6.6s", delay: "1.3s" },
    { x: "59%", y: "66%", size: 2, dur: "8.5s", delay: "0.6s" },
    { x: "63%", y: "80%", size: 3, dur: "7.1s", delay: "1.9s" },
    { x: "67%", y: "54%", size: 2, dur: "7.5s", delay: "2.8s" },
    { x: "71%", y: "72%", size: 3, dur: "6.8s", delay: "2.2s" },
    { x: "75%", y: "84%", size: 2, dur: "8.0s", delay: "1.5s" },
    { x: "79%", y: "64%", size: "3", dur: "6.3s", delay: "0.7s" },
    { x: "83%", y: "76%", size: 2, dur: "7.7s", delay: "2.6s" },
    { x: "42%", y: "48%", size: 2, dur: "6.9s", delay: "1.4s" },
    { x: "54%", y: "46%", size: 3, dur: "7.3s", delay: "0.2s" },
    { x: "61%", y: "50%", size: 2, dur: "8.1s", delay: "3.0s" },
    { x: "48%", y: "56%", size: 3, dur: "6.7s", delay: "1.8s" },
  ];
  MOTE_CONFIGS.forEach((mote) => {
    const span = document.createElement("span");
    span.className = "intro-mote";
    span.style.left = mote.x;
    span.style.top = mote.y;
    span.style.width = `${mote.size}px`;
    span.style.height = `${mote.size}px`;
    span.style.setProperty("--mote-dur", mote.dur);
    span.style.setProperty("--mote-delay", mote.delay);
    finaleMotes.appendChild(span);
  });

  const fallback = document.createElement("div");
  fallback.className = "intro-fallback";
  fallback.setAttribute("role", "status");
  fallback.innerHTML = `
    <div class="intro-fallback-card">
      <p class="intro-fallback-num"></p>
      <h2 class="intro-fallback-title"></h2>
    </div>
  `;
  const fallbackNum = fallback.querySelector(".intro-fallback-num");
  const fallbackTitle = fallback.querySelector(".intro-fallback-title");

  const vignette = document.createElement("div");
  vignette.className = "intro-vignette";
  vignette.setAttribute("aria-hidden", "true");

  const cornerVignette = document.createElement("div");
  cornerVignette.className = "intro-corner-vignette";
  cornerVignette.setAttribute("aria-hidden", "true");

  stage.append(stageMedia, finaleAmbientGlow, finaleMotes, fallback, vignette, cornerVignette);
  rootElement.appendChild(stage);

  let activeSlot = slotA;
  let standbySlot = slotB;
  let isMuted = true;
  let currentScene = null;
  let posterFailed = false;
  let opToken = 0;

  let armedSceneId = null;
  let armingSceneId = null;
  let armPromise = null;
  let armCancel = null;

  let loopCancel = null;
  let loopCueReady = false;
  let loopSwapping = false;

  const passMetrics = [];
  const preloadCache = new Set();

  const motionQuery =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let reducedMotion = Boolean(motionQuery?.matches);

  const syncReducedMotionClass = () => {
    rootElement.classList.toggle("is-reduced-motion", reducedMotion);
  };
  syncReducedMotionClass();

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const getQuality = (video) => {
    const q = video?.getVideoPlaybackQuality?.();
    if (!q) return { presentedFrames: null, droppedFrames: null };
    const total = typeof q.totalVideoFrames === "number" ? q.totalVideoFrames : 0;
    const dropped = typeof q.droppedVideoFrames === "number" ? q.droppedVideoFrames : 0;
    return {
      presentedFrames: Math.max(0, total - dropped),
      droppedFrames: dropped,
    };
  };

  const logHandoff = (entry) => {
    if (!debugEnabled) return;
    console.log("[intro:debug] handoff", entry);
    if (entry.direction === "forward") {
      passMetrics.push(entry);
    }
  };

  const logPassSummary = () => {
    if (!debugEnabled || passMetrics.length === 0) return;
    const count = passMetrics.length;
    const armedCount = passMetrics.filter((m) => m.wasArmed).length;
    const avgGestureMs = Math.round(
      passMetrics.reduce((sum, m) => sum + (m.gestureToClipFirstFrameMs ?? 0), 0) / count,
    );
    const totalPresented = passMetrics.reduce(
      (sum, m) => sum + (m.clipPresentedFrames ?? 0),
      0,
    );
    const totalDropped = passMetrics.reduce((sum, m) => sum + (m.clipDroppedFrames ?? 0), 0);
    const passDurationMs = Math.round(
      (passMetrics[count - 1].passEndMs ?? 0) - (passMetrics[0].passStartMs ?? 0),
    );
    console.log("[intro:debug] pass summary", {
      handoffs: count,
      armedCount,
      avgGestureToClipFirstFrameMs: avgGestureMs,
      totalClipPresentedFrames: totalPresented,
      totalClipDroppedFrames: totalDropped,
      passDurationMs,
    });
    passMetrics.length = 0;
  };

  const setFinaleAlive = (alive) => {
    stage.classList.toggle("is-finale-alive", Boolean(alive) && !reducedMotion);
  };

  const showFallback = (scene) => {
    if (!scene) return;
    fallbackNum.textContent = `SCENE ${scene.id}`;
    fallbackTitle.textContent = scene.title;
    fallback.classList.add("is-visible");
  };

  const hideFallback = () => {
    fallback.classList.remove("is-visible");
  };

  const setPoster = (scene) => {
    posterFailed = false;
    if (!scene?.poster) {
      posterFailed = true;
      posterImg.removeAttribute("src");
      showFallback(scene);
      return Promise.resolve({ ok: false, frameTime: performance.now() });
    }
    posterImg.alt = `${scene.title} still frame`;

    return new Promise((resolve) => {
      if (posterImg.getAttribute("src") === scene.poster && posterImg.complete && posterImg.naturalWidth > 0) {
        resolve({ ok: true, frameTime: performance.now() });
        return;
      }
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        posterImg.removeEventListener("load", onLoad);
        posterImg.removeEventListener("error", onError);
        resolve({ ok, frameTime: performance.now() });
      };
      const onLoad = () => {
        if (typeof posterImg.decode === "function") {
          posterImg.decode().then(() => done(true), () => done(true));
        } else {
          done(true);
        }
      };
      const onError = () => done(false);
      posterImg.addEventListener("load", onLoad);
      posterImg.addEventListener("error", onError);
      posterImg.src = scene.poster;
    });
  };

  posterImg.addEventListener("error", () => {
    posterFailed = true;
    showFallback(currentScene);
  });

  posterImg.addEventListener("load", () => {
    posterFailed = false;
    if (reducedMotion) {
      hideFallback();
    }
  });

  const safePlay = async (video, { forceMuted = false } = {}) => {
    video.playbackRate = 1;
    video.muted = forceMuted ? true : isMuted;
    try {
      await video.play();
      return true;
    } catch (err) {
      if (!forceMuted && !isMuted && err?.name === "NotAllowedError") {
        isMuted = true;
        slotA.muted = true;
        slotB.muted = true;
        onMutedFallback?.(true);
        try {
          await video.play();
          return true;
        } catch {
          return false;
        }
      }
      return err?.name === "AbortError";
    }
  };

  /**
   * Resolves only after the video paints a frame (via requestVideoFrameCallback),
   * or falls back to "playing" + readyState >= 3 when rVFC is unavailable.
   */
  const waitForFirstFrame = (video, { timeoutMs = 4000 } = {}) =>
    new Promise((resolve) => {
      let settled = false;
      let rvfcId = 0;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        video.removeEventListener("playing", onPlaying);
        video.removeEventListener("canplay", onCanPlay);
        video.removeEventListener("error", onError);
        if (rvfcId && typeof video.cancelVideoFrameCallback === "function") {
          try {
            video.cancelVideoFrameCallback(rvfcId);
          } catch {
            // Ignore cancellation errors
          }
        }
        resolve({ ok, frameTime: performance.now() });
      };

      const onError = () => finish(false);
      const onCanPlay = () => {
        if (!video.paused && video.readyState >= 3) finish(true);
      };
      const onPlaying = () => {
        if (video.readyState >= 3) finish(true);
      };

      const timer = setTimeout(() => finish(video.readyState >= 2), timeoutMs);
      video.addEventListener("error", onError);

      if (typeof video.requestVideoFrameCallback === "function") {
        rvfcId = video.requestVideoFrameCallback(() => finish(true));
      } else {
        video.addEventListener("playing", onPlaying);
        video.addEventListener("canplay", onCanPlay);
        if (!video.paused && video.readyState >= 3) {
          finish(true);
        }
      }
    });

  /**
   * Loads a video paused on frame 0 without calling play() (zero active decode).
   */
  const primePausedOnSlot = (video, src, { loop = false, poster = "", timeoutMs = 6000 } = {}) => {
    let cancelFn = null;
    const promise = new Promise((resolve) => {
      if (!src) {
        resolve(false);
        return;
      }

      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        video.removeEventListener("canplay", onCanPlay);
        video.removeEventListener("seeked", onSeeked);
        video.removeEventListener("error", onError);
        resolve(ok);
      };

      const seekZeroIfNeeded = () => {
        if (video.currentTime > 0.02) {
          try {
            video.currentTime = 0;
            return;
          } catch {
            // Ignore seek failure
          }
        }
        finish(true);
      };

      const onCanPlay = () => seekZeroIfNeeded();
      const onSeeked = () => {
        if (video.readyState >= 3) finish(true);
      };
      const onError = () => finish(false);
      const timer = setTimeout(() => finish(video.readyState >= 2), timeoutMs);

      cancelFn = () => finish(false);

      video.pause();
      video.classList.remove("is-active");
      video.style.transition = "none";
      video.loop = loop;
      video.playbackRate = 1;
      video.preload = "auto";
      video.muted = true;
      if (poster) {
        video.poster = poster;
      } else {
        video.removeAttribute("poster");
      }

      video.addEventListener("canplay", onCanPlay);
      video.addEventListener("seeked", onSeeked);
      video.addEventListener("error", onError);
      video.src = src;
      video.load();
    });

    return { promise, cancel: () => cancelFn?.() };
  };

  const clearArmState = () => {
    armCancel?.();
    armCancel = null;
    armedSceneId = null;
    armingSceneId = null;
    armPromise = null;
  };

  /**
   * Arms the current scene's transition clip paused at frame 0 on standbySlot
   * while the hold plays (strictly one active decode at a time).
   */
  const armTransition = (scene, token) => {
    clearArmState();
    if (reducedMotion || !scene?.transition || token !== opToken) return;

    armingSceneId = scene.id;
    const { promise, cancel } = primePausedOnSlot(standbySlot, scene.transition, {
      loop: false,
      poster: scene.poster,
    });
    armCancel = cancel;
    armPromise = promise.then((ok) => {
      if (ok && token === opToken && armingSceneId === scene.id) {
        armedSceneId = scene.id;
      }
      return ok;
    });
  };

  /**
   * Opacity-only crossfade between incomingSlot and outgoingSlot.
   * Swaps active/standby roles and pauses outgoingSlot ONLY AFTER the fade finishes.
   */
  const crossfadeAndSwap = async (incomingSlot, outgoingSlot, fadeMs) => {
    const duration = reducedMotion ? 0 : Math.max(0, fadeMs);
    const hasPrevActive = outgoingSlot.classList.contains("is-active");

    incomingSlot.muted = isMuted;
    incomingSlot.style.transition = duration > 0 ? `opacity ${duration}ms ease` : "none";
    outgoingSlot.style.transition =
      duration > 0 && hasPrevActive ? `opacity ${duration}ms ease` : "none";

    incomingSlot.style.zIndex = "3";
    outgoingSlot.style.zIndex = "2";
    void incomingSlot.offsetWidth;

    const crossfadeStart = performance.now();
    incomingSlot.classList.add("is-active");
    outgoingSlot.classList.remove("is-active");

    if (duration > 0) {
      await wait(duration);
    }
    const crossfadeEnd = performance.now();

    outgoingSlot.pause();
    outgoingSlot.style.zIndex = "2";
    incomingSlot.style.zIndex = "2";

    activeSlot = incomingSlot;
    standbySlot = outgoingSlot;

    return { crossfadeStart, crossfadeEnd };
  };

  /**
   * Drives the single-decode transition playback schedule via requestVideoFrameCallback
   * (rAF fallback, no timeupdate):
   * - Calls onWake() at ~400ms before clip end.
   * - Resolves at ~250ms before clip end to trigger the ~250ms handoff crossfade.
   */
  const watchTransitionClip = (
    video,
    {
      wakeBeforeSec = 0.4,
      fadeBeforeSec = 0.25,
      revealAtRatio = null,
      slowMoFromRatio = null,
      slowMoTargetRate = 0.55,
      onWake,
      onRevealProgress,
    } = {},
  ) =>
    new Promise((resolve) => {
      let settled = false;
      let woken = false;
      let revealed = false;
      let handle = 0;
      const useRvfc = typeof video.requestVideoFrameCallback === "function";

      const triggerWake = () => {
        if (woken) return;
        woken = true;
        onWake?.();
      };

      const triggerReveal = () => {
        if (revealed) return;
        revealed = true;
        onRevealProgress?.();
      };

      const finish = () => {
        if (settled) return;
        settled = true;
        triggerReveal();
        triggerWake();
        clearTimeout(safetyTimer);
        video.removeEventListener("ended", finish);
        video.removeEventListener("error", finish);
        video.removeEventListener("timeupdate", onTimeUpdate);
        if (handle) {
          if (useRvfc && typeof video.cancelVideoFrameCallback === "function") {
            try {
              video.cancelVideoFrameCallback(handle);
            } catch {
              // Ignore cancellation errors
            }
          } else {
            cancelAnimationFrame(handle);
          }
        }
        resolve();
      };

      const checkProgress = () => {
        if (settled) return false;
        const dur = video.duration;
        const cur = video.currentTime;
        if (Number.isFinite(dur) && dur > 0.5) {
          const ratio = cur / dur;
          if (!revealed && revealAtRatio !== null && ratio >= revealAtRatio) {
            triggerReveal();
          }
          if (slowMoFromRatio !== null && ratio >= slowMoFromRatio) {
            const span = Math.max(0.05, 0.96 - slowMoFromRatio);
            const t = Math.min(1, Math.max(0, (ratio - slowMoFromRatio) / span));
            const eased = t * t * (3 - 2 * t);
            video.playbackRate = Math.max(
              slowMoTargetRate,
              1 - eased * (1 - slowMoTargetRate),
            );
          }
          const remaining = dur - cur;
          if (!woken && remaining <= wakeBeforeSec) {
            triggerWake();
          }
          if (remaining <= fadeBeforeSec) {
            finish();
            return true;
          }
        }
        return false;
      };

      const onTimeUpdate = () => {
        checkProgress();
      };

      const tick = () => {
        if (settled) return;
        if (checkProgress()) return;
        if (video.ended) {
          finish();
          return;
        }
        scheduleNext();
      };

      const scheduleNext = () => {
        if (settled) return;
        if (useRvfc) {
          handle = video.requestVideoFrameCallback(tick);
        } else {
          handle = requestAnimationFrame(tick);
        }
      };

      const rawDur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
      const safetyTimer = setTimeout(finish, (rawDur / slowMoTargetRate) * 1000 + 1200);
      video.addEventListener("ended", finish);
      video.addEventListener("error", finish);
      video.addEventListener("timeupdate", onTimeUpdate);
      scheduleNext();
    });

  const stopHoldLoop = () => {
    loopCancel?.();
    loopCancel = null;
    loopCueReady = false;
    loopSwapping = false;
  };

  /**
   * Seamless ~250ms crossfade hold loop used only when standbySlot is not armed
   * for a forward transition (e.g. final scene hold).
   */
  const startSeamlessHoldLoop = (scene, token) => {
    stopHoldLoop();
    if (reducedMotion || !scene?.hold) return;

    const cueStandby = () => {
      loopCueReady = false;
      if (token !== opToken || reducedMotion) return;
      const { promise } = primePausedOnSlot(standbySlot, scene.hold, {
        loop: false,
        poster: scene.poster,
      });
      void promise.then((ok) => {
        if (ok && token === opToken) {
          loopCueReady = true;
        }
      });
    };

    cueStandby();

    let cancelled = false;
    let watchHandle = 0;
    const useRvfc = typeof activeSlot.requestVideoFrameCallback === "function";

    const scheduleWatch = (video) => {
      if (cancelled || token !== opToken) return;
      if (useRvfc && typeof video.requestVideoFrameCallback === "function") {
        watchHandle = video.requestVideoFrameCallback(tick);
      } else {
        watchHandle = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (cancelled || token !== opToken || reducedMotion) return;
      const currentVideo = activeSlot;
      const dur = currentVideo.duration;
      const cur = currentVideo.currentTime;

      if (loopCueReady && Number.isFinite(dur) && dur > 0.6 && dur - cur > 0.45) {
        currentVideo.loop = false;
      }

      if (
        !loopSwapping &&
        Number.isFinite(dur) &&
        dur > 0.6 &&
        (dur - cur <= 0.25 || currentVideo.ended)
      ) {
        if (loopCueReady) {
          loopSwapping = true;
          loopCueReady = false;
          void (async () => {
            const incoming = standbySlot;
            const outgoing = activeSlot;
            try {
              incoming.currentTime = 0;
            } catch {
              // Ignore seek errors
            }
            const framePromise = waitForFirstFrame(incoming, { timeoutMs: 400 });
            const played = await safePlay(incoming, { forceMuted: false });
            if (cancelled || token !== opToken) return;

            if (played) {
              const frameRes = await framePromise;
              if (cancelled || token !== opToken) return;
              if (frameRes.ok) {
                await crossfadeAndSwap(incoming, outgoing, 250);
                if (cancelled || token !== opToken) return;
                cueStandby();
              }
            } else {
              outgoing.currentTime = 0;
              await safePlay(outgoing);
            }

            if (!cancelled && token === opToken) {
              loopSwapping = false;
              scheduleWatch(activeSlot);
            }
          })();
          return;
        }
      }

      scheduleWatch(currentVideo);
    };

    loopCancel = () => {
      cancelled = true;
      if (watchHandle) {
        if (useRvfc && typeof activeSlot.cancelVideoFrameCallback === "function") {
          try {
            activeSlot.cancelVideoFrameCallback(watchHandle);
          } catch {
            // Ignore cancellation errors
          }
        } else {
          cancelAnimationFrame(watchHandle);
        }
      }
    };

    scheduleWatch(activeSlot);
  };

  const fadeOutToPoster = async (outgoingSlot, fadeMs) => {
    const duration = reducedMotion ? 0 : Math.max(0, fadeMs);
    outgoingSlot.style.transition = duration > 0 ? `opacity ${duration}ms ease` : "none";
    void outgoingSlot.offsetWidth;

    const crossfadeStart = performance.now();
    outgoingSlot.classList.remove("is-active");

    if (duration > 0) {
      await wait(duration);
    }
    const crossfadeEnd = performance.now();

    outgoingSlot.pause();
    outgoingSlot.style.zIndex = "2";
    activeSlot = outgoingSlot;
    standbySlot = outgoingSlot === slotA ? slotB : slotA;

    return { crossfadeStart, crossfadeEnd };
  };

  const showHold = async (
    scene,
    fadeMs = 0,
    {
      gestureTime = performance.now(),
      direction = "init",
      fromScene = null,
      armNextTransition = false,
      seamlessLoop = false,
    } = {},
  ) => {
    stopHoldLoop();
    clearArmState();
    const token = ++opToken;
    currentScene = scene;
    setFinaleAlive(Boolean(scene?.finale));
    hideFallback();

    const deferPosterSwap = !reducedMotion && Boolean(fromScene?.finale || (fromScene && !fromScene.hold));
    if (!deferPosterSwap) {
      void setPoster(scene);
    }

    if (reducedMotion || scene.finale || !scene.hold) {
      if (reducedMotion) {
        slotA.pause();
        slotB.pause();
        slotA.classList.remove("is-active");
        slotB.classList.remove("is-active");
        return;
      }
      const posterRes = await setPoster(scene);
      if (token !== opToken) return;
      const { crossfadeStart, crossfadeEnd } = await fadeOutToPoster(activeSlot, fadeMs);
      if (token !== opToken) return;
      if (direction !== "init") {
        logHandoff({
          direction,
          from: fromScene?.id ?? null,
          to: scene.id,
          gestureToClipFirstFrameMs: Math.round(posterRes.frameTime - gestureTime),
          wasArmed: false,
          clipPresentedFrames: null,
          clipDroppedFrames: null,
          clipEndToHoldFirstFrameGapMs: Math.round(posterRes.frameTime - crossfadeStart),
          crossfadeStartMs: Math.round(crossfadeStart),
          crossfadeEndMs: Math.round(crossfadeEnd),
        });
      }
      return;
    }

    const incoming = standbySlot;
    const outgoing = activeSlot;

    const { promise: primedPromise } = primePausedOnSlot(incoming, scene.hold, {
      loop: true,
      poster: scene.poster,
    });
    const primed = await primedPromise;
    if (token !== opToken) return;

    if (!primed) {
      outgoing.classList.remove("is-active");
      outgoing.pause();
      showFallback(scene);
      return;
    }

    const framePromise = waitForFirstFrame(incoming, { timeoutMs: 1200 });
    const played = await safePlay(incoming, { forceMuted: true });
    if (token !== opToken) return;

    if (!played) {
      outgoing.classList.remove("is-active");
      outgoing.pause();
      showFallback(scene);
      return;
    }

    const frameRes = await framePromise;
    if (token !== opToken) return;

    if (!frameRes.ok) {
      outgoing.classList.remove("is-active");
      outgoing.pause();
      showFallback(scene);
      return;
    }

    if (!posterFailed) {
      hideFallback();
    }

    const { crossfadeStart, crossfadeEnd } = await crossfadeAndSwap(incoming, outgoing, fadeMs);
    if (token !== opToken) return;

    if (deferPosterSwap) {
      void setPoster(scene);
    }

    if (direction !== "init") {
      logHandoff({
        direction,
        from: fromScene?.id ?? null,
        to: scene.id,
        gestureToClipFirstFrameMs: Math.round(frameRes.frameTime - gestureTime),
        wasArmed: false,
        clipPresentedFrames: null,
        clipDroppedFrames: null,
        clipEndToHoldFirstFrameGapMs: Math.round(frameRes.frameTime - crossfadeStart),
        crossfadeStartMs: Math.round(crossfadeStart),
        crossfadeEndMs: Math.round(crossfadeEnd),
      });
    }

    if (armNextTransition) {
      armTransition(scene, token);
    } else if (seamlessLoop) {
      startSeamlessHoldLoop(scene, token);
    }

    if (scene.poster && !preloadCache.has(scene.poster)) {
      const img = new Image();
      img.src = scene.poster;
      preloadCache.add(scene.poster);
    }
  };

  const continueHold = async (
    scene,
    { armNextTransition = false, seamlessLoop = false } = {},
  ) => {
    const token = ++opToken;
    currentScene = scene;
    hideFallback();

    if (reducedMotion || scene.finale || !scene.hold) {
      return;
    }

    // Keep activeSlot playing continuously; switch standbySlot between arming and seamless looping
    if (armNextTransition) {
      stopHoldLoop();
      activeSlot.loop = true;
      armTransition(scene, token);
    } else if (seamlessLoop) {
      clearArmState();
      startSeamlessHoldLoop(scene, token);
    }
  };

  const playTransition = async (
    fromScene,
    toScene,
    {
      gestureTime = performance.now(),
      armNextTransition = false,
      isLastTarget = false,
      onRevealProgress = null,
    } = {},
  ) => {
    stopHoldLoop();
    const token = ++opToken;
    currentScene = fromScene;
    setFinaleAlive(false);

    if (reducedMotion) {
      clearArmState();
      await showHold(toScene, 0, {
        gestureTime,
        direction: "forward:reduced",
        fromScene,
        armNextTransition,
        seamlessLoop: false,
      });
      return;
    }

    const wasArmed = armedSceneId === fromScene.id;
    const isArmingSame = armingSceneId === fromScene.id && armPromise;
    const transitionSlot = standbySlot;
    const previousHoldSlot = activeSlot;

    // 1. Start armed transition clip immediately (or wait at most 400ms total)
    let readyForPlay = wasArmed;
    if (!readyForPlay) {
      if (isArmingSame) {
        const elapsed = performance.now() - gestureTime;
        const budget = Math.max(40, 400 - elapsed);
        readyForPlay = await Promise.race([
          armPromise,
          wait(budget).then(() => transitionSlot.readyState >= 2),
        ]);
      } else {
        const { promise } = primePausedOnSlot(transitionSlot, fromScene.transition, {
          loop: false,
          poster: fromScene.poster,
          timeoutMs: 380,
        });
        readyForPlay = await promise;
      }
    }

    if (token !== opToken) return;
    clearArmState();

    if (!readyForPlay && transitionSlot.readyState < 2) {
      showFallback(fromScene);
      await showHold(toScene, 250, {
        gestureTime,
        direction: "forward:fallback",
        fromScene,
        armNextTransition,
        seamlessLoop: !armNextTransition,
      });
      return;
    }

    try {
      if (transitionSlot.currentTime > 0.02) {
        transitionSlot.currentTime = 0;
      }
    } catch {
      // Ignore seek errors
    }

    const remainingFrameBudget = Math.max(80, 400 - (performance.now() - gestureTime));
    const clipFramePromise = waitForFirstFrame(transitionSlot, {
      timeoutMs: wasArmed ? 400 : remainingFrameBudget,
    });
    const played = await safePlay(transitionSlot, { forceMuted: true });
    if (token !== opToken) return;

    if (!played) {
      showFallback(fromScene);
      await showHold(toScene, 250, {
        gestureTime,
        direction: "forward:fallback",
        fromScene,
        armNextTransition,
        seamlessLoop: !armNextTransition,
      });
      return;
    }

    const clipFrameRes = await clipFramePromise;
    if (token !== opToken) return;

    hideFallback();
    // Crossfade hold -> transition clip over ~150ms (opacity only)
    await crossfadeAndSwap(transitionSlot, previousHoldSlot, 150);
    if (token !== opToken) return;

    // 2. If target is a poster-only finale, decode its poster behind the active clip
    //    (single decoder: no second video). Otherwise prime next hold paused on frame 0.
    const isPosterFinale = Boolean(toScene.finale || !toScene.hold);
    const nextHoldSlot = standbySlot;
    let nextHoldPrimedPromise = null;
    let posterReadyPromise = null;

    if (isPosterFinale) {
      currentScene = toScene;
      posterReadyPromise = setPoster(toScene);
    } else {
      ({ promise: nextHoldPrimedPromise } = primePausedOnSlot(nextHoldSlot, toScene.hold, {
        loop: true,
        poster: toScene.poster,
      }));
      if (toScene.poster && !preloadCache.has(toScene.poster)) {
        const img = new Image();
        img.src = toScene.poster;
        preloadCache.add(toScene.poster);
      }
    }

    let holdFramePromise = null;
    const wakeNextHold = async () => {
      if (isPosterFinale || holdFramePromise || token !== opToken) return;
      await nextHoldPrimedPromise;
      if (token !== opToken) return;
      try {
        if (nextHoldSlot.currentTime > 0.02) {
          nextHoldSlot.currentTime = 0;
        }
      } catch {
        // Ignore seek errors
      }
      holdFramePromise = waitForFirstFrame(nextHoldSlot, { timeoutMs: 800 });
      await safePlay(nextHoldSlot, { forceMuted: true });
    };

    // 3. Wake next hold at ~400ms before clip end; trigger fade at ~250ms before clip end.
    // Trigger incoming text reveal at ~58% clip progress so Scene 02-04 land with camera motion;
    // on Scene 04, ease playbackRate 1.0 -> 0.55 after 65% and start continuous Ken Burns drift.
    await watchTransitionClip(transitionSlot, {
      wakeBeforeSec: 0.4,
      fadeBeforeSec: isPosterFinale ? 0.35 : 0.25,
      revealAtRatio: 0.58,
      slowMoFromRatio: isPosterFinale ? 0.65 : null,
      slowMoTargetRate: 0.55,
      onWake: () => {
        void wakeNextHold();
      },
      onRevealProgress: () => {
        if (token !== opToken) return;
        if (isPosterFinale) {
          setFinaleAlive(true);
        }
        onRevealProgress?.();
      },
    });
    if (token !== opToken) return;

    if (isPosterFinale) {
      const posterRes = await posterReadyPromise;
      if (token !== opToken) return;
      if (!posterRes?.ok) {
        showFallback(toScene);
      } else {
        hideFallback();
      }
      const clipQuality = getQuality(transitionSlot);
      const { crossfadeStart, crossfadeEnd } = await fadeOutToPoster(transitionSlot, 450);
      if (token !== opToken) return;

      logHandoff({
        direction: "forward",
        from: fromScene.id,
        to: toScene.id,
        gestureToClipFirstFrameMs: Math.round(clipFrameRes.frameTime - gestureTime),
        wasArmed,
        clipPresentedFrames: clipQuality.presentedFrames,
        clipDroppedFrames: clipQuality.droppedFrames,
        clipEndToHoldFirstFrameGapMs: Math.round(posterRes.frameTime - crossfadeStart),
        crossfadeStartMs: Math.round(crossfadeStart),
        crossfadeEndMs: Math.round(crossfadeEnd),
        passStartMs: gestureTime,
        passEndMs: crossfadeEnd,
      });

      if (isLastTarget) {
        logPassSummary();
      }
      return;
    }

    if (!holdFramePromise) {
      await wakeNextHold();
      if (token !== opToken) return;
    }

    const holdFrameRes = await holdFramePromise;
    if (token !== opToken) return;

    if (!holdFrameRes?.ok) {
      showFallback(toScene);
      return;
    }

    void setPoster(toScene);
    hideFallback();

    // 4. Crossfade (~250ms) to next scene's hold while clip still plays final frames
    const clipQuality = getQuality(transitionSlot);
    const { crossfadeStart, crossfadeEnd } = await crossfadeAndSwap(
      nextHoldSlot,
      transitionSlot,
      250,
    );
    if (token !== opToken) return;

    logHandoff({
      direction: "forward",
      from: fromScene.id,
      to: toScene.id,
      gestureToClipFirstFrameMs: Math.round(clipFrameRes.frameTime - gestureTime),
      wasArmed,
      clipPresentedFrames: clipQuality.presentedFrames,
      clipDroppedFrames: clipQuality.droppedFrames,
      clipEndToHoldFirstFrameGapMs: Math.round(holdFrameRes.frameTime - crossfadeStart),
      crossfadeStartMs: Math.round(crossfadeStart),
      crossfadeEndMs: Math.round(crossfadeEnd),
      passStartMs: gestureTime,
      passEndMs: crossfadeEnd,
    });

    if (isLastTarget) {
      logPassSummary();
    }

    if (armNextTransition) {
      armTransition(toScene, token);
    } else {
      startSeamlessHoldLoop(toScene, token);
    }
  };

  const setMuted = (muted) => {
    isMuted = Boolean(muted);
    activeSlot.muted = isMuted;
  };

  const handleMotionChange = (e) => {
    reducedMotion = Boolean(e.matches);
    syncReducedMotionClass();
    if (currentScene) {
      void showHold(currentScene, 0, {
        armNextTransition: false,
        seamlessLoop: false,
      });
    }
  };

  motionQuery?.addEventListener("change", handleMotionChange);

  const destroy = () => {
    stopHoldLoop();
    clearArmState();
    opToken += 1;
    motionQuery?.removeEventListener("change", handleMotionChange);
    slotA.pause();
    slotB.pause();
    preloadCache.clear();
  };

  return {
    showHold,
    continueHold,
    playTransition,
    setFinaleAlive,
    setMuted,
    isReducedMotion: () => reducedMotion,
    destroy,
  };
}
