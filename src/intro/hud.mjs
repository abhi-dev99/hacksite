const PREV_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M18 15l-6-6-6 6" />
  </svg>
`;

const NEXT_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
`;

const MUTED_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
`;

const SOUND_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
`;

function padTwo(num) {
  return String(num).padStart(2, "0");
}

/**
 * Intro HUD: top-right Skip button, optional timed scene captions, bottom counter,
 * title, progress segments, prev/next arrows, and mute toggle.
 */
export function createHud(
  rootElement,
  scenes,
  { captionsEnabled = true, onPrev, onNext, onToggleSound, onSkip } = {},
) {
  const hud = document.createElement("div");
  hud.className = "intro-hud";

  const topBar = document.createElement("div");
  topBar.className = "intro-hud-top";

  const skipBtn = document.createElement("button");
  skipBtn.type = "button";
  skipBtn.className = "intro-skip";
  skipBtn.textContent = "SKIP INTRO";
  skipBtn.setAttribute("aria-label", "Skip intro and go to home page");
  topBar.appendChild(skipBtn);

  const captionsBox = captionsEnabled ? document.createElement("div") : null;
  if (captionsBox) {
    captionsBox.className = "intro-captions";
    captionsBox.setAttribute("aria-live", "polite");
  }

  const bottomBar = document.createElement("div");
  bottomBar.className = "intro-hud-bottom";

  const meta = document.createElement("div");
  meta.className = "intro-meta";

  const counter = document.createElement("p");
  counter.className = "intro-counter";
  counter.setAttribute("aria-live", "polite");

  const title = document.createElement("h1");
  title.className = "intro-title";

  const segmentsWrap = document.createElement("div");
  segmentsWrap.className = "intro-segments";
  segmentsWrap.setAttribute("aria-hidden", "true");

  const segments = scenes.map(() => {
    const seg = document.createElement("span");
    seg.className = "intro-segment";
    segmentsWrap.appendChild(seg);
    return seg;
  });

  meta.append(counter, title, segmentsWrap);

  const controls = document.createElement("div");
  controls.className = "intro-controls";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "intro-btn";
  prevBtn.innerHTML = PREV_ICON;
  prevBtn.setAttribute("aria-label", "Previous scene");

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "intro-btn";
  nextBtn.innerHTML = NEXT_ICON;
  nextBtn.setAttribute("aria-label", "Next scene");

  const soundBtn = document.createElement("button");
  soundBtn.type = "button";
  soundBtn.className = "intro-btn";
  soundBtn.setAttribute("aria-pressed", "false");

  controls.append(prevBtn, nextBtn, soundBtn);
  bottomBar.append(meta, controls);
  if (captionsBox) {
    hud.append(topBar, captionsBox, bottomBar);
  } else {
    hud.append(topBar, bottomBar);
  }
  rootElement.appendChild(hud);

  let captionTimer = 0;

  const setSoundState = (muted) => {
    const unmuted = !muted;
    soundBtn.setAttribute("aria-pressed", String(unmuted));
    soundBtn.setAttribute("aria-label", unmuted ? "Mute sound" : "Unmute sound");
    soundBtn.innerHTML = `${unmuted ? SOUND_ICON : MUTED_ICON}<span>${unmuted ? "Sound On" : "Muted"}</span>`;
  };
  setSoundState(true);

  const clearCaptions = () => {
    clearTimeout(captionTimer);
    captionTimer = 0;
    captionsBox?.classList.remove("is-visible");
  };

  const renderCaptions = (lines = []) => {
    if (!captionsBox) return;
    captionsBox.replaceChildren();
    if (!lines.length) return;

    if (lines.length === 1) {
      const el = document.createElement("h2");
      el.className = "intro-caption-main intro-caption-main--solo";
      el.textContent = lines[0];
      captionsBox.appendChild(el);
      return;
    }

    lines.forEach((line, idx) => {
      const el = document.createElement(idx === 1 ? "h2" : "p");
      el.className =
        idx === 0
          ? "intro-caption-kicker"
          : idx === 1
            ? "intro-caption-main"
            : "intro-caption-sub";
      el.textContent = line;
      captionsBox.appendChild(el);
    });
  };

  const scheduleCaptions = (scene) => {
    clearCaptions();
    if (!captionsBox || !scene?.captions?.length) return;
    renderCaptions(scene.captions);
    captionTimer = setTimeout(() => {
      captionsBox.classList.add("is-visible");
    }, 400);
  };

  const updateScene = (index, scene, { busy = false } = {}) => {
    const total = padTwo(scenes.length);
    const current = padTwo(index + 1);
    counter.textContent = `SCENE ${current} / ${total}`;
    title.textContent = scene.title;

    segments.forEach((seg, segIdx) => {
      seg.classList.toggle("is-active", segIdx === index);
    });

    prevBtn.disabled = busy || index <= 0;
    nextBtn.disabled = busy;
  };

  const onEscape = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onSkip?.();
    }
  };

  prevBtn.addEventListener("click", () => onPrev?.());
  nextBtn.addEventListener("click", () => onNext?.());
  soundBtn.addEventListener("click", () => onToggleSound?.());
  skipBtn.addEventListener("click", () => onSkip?.());
  window.addEventListener("keydown", onEscape);

  return {
    updateScene,
    scheduleCaptions,
    clearCaptions,
    setSoundState,
    destroy() {
      clearCaptions();
      window.removeEventListener("keydown", onEscape);
    },
  };
}
