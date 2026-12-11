const PREV_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <path d="M15 18l-6-6 6-6" />
  </svg>
`;

const NEXT_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <path d="M9 18l6-6-6-6" />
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

const ARROW_DOWN_ICON = `
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <path d="M12 5v14" />
    <path d="M19 12l-7 7-7-7" />
  </svg>
`;

const ARROW_RIGHT_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M13 5l7 7-7 7" />
  </svg>
`;

function padTwo(num) {
  return String(num).padStart(2, "0");
}

function el(tag, className, textContent) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

/**
 * Intro HUD: directional scrims, timed scene text overlays (01-08) that hold
 * at full opacity until slide transition, clickable progress segments, < / >
 * buttons, mute toggle, and SKIP INTRO / JOIN THE HEIST actions.
 */
export function createHud(
  rootElement,
  scenes,
  {
    captionsEnabled = true,
    onPrev,
    onNext,
    onSelectScene,
    onToggleSound,
    onSkip,
    onJoin,
  } = {},
) {
  const scrim = el("div", "intro-scrim intro-scrim--left");
  scrim.setAttribute("aria-hidden", "true");

  const hud = el("div", "intro-hud");

  const topBar = el("div", "intro-hud-top");

  const brandBadge = el("div", "intro-brand-badge");
  brandBadge.append(
    el("span", "intro-brand-dot"),
    el("span", "", "CODE HEIST // BRIEFING"),
  );

  const skipBtn = el("button", "intro-skip", "SKIP INTRO");
  skipBtn.type = "button";
  skipBtn.setAttribute("aria-label", "Skip intro and go to home page");
  topBar.append(brandBadge, skipBtn);

  const captionsBox = captionsEnabled ? el("div", "intro-captions") : null;
  if (captionsBox) {
    captionsBox.setAttribute("aria-live", "polite");
  }

  const bottomBar = el("div", "intro-hud-bottom");
  const meta = el("div", "intro-meta");

  const counter = el("p", "intro-counter");
  counter.setAttribute("aria-live", "polite");

  const segmentsWrap = el("div", "intro-segments");
  segmentsWrap.setAttribute("role", "tablist");
  segmentsWrap.setAttribute("aria-label", "Intro scenes");

  const segments = scenes.map((scene, idx) => {
    const seg = el("button", "intro-segment");
    seg.type = "button";
    seg.setAttribute("role", "tab");
    seg.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    seg.setAttribute("aria-label", `Scene ${padTwo(idx + 1)}: ${scene.label || scene.title}`);
    seg.title = `${padTwo(idx + 1)} / ${padTwo(scenes.length)} — ${scene.label || scene.title}`;
    seg.addEventListener("click", () => onSelectScene?.(idx));
    segmentsWrap.appendChild(seg);
    return seg;
  });

  meta.append(counter, segmentsWrap);

  const controls = el("div", "intro-controls");

  const prevBtn = el("button", "intro-btn intro-btn--arrow");
  prevBtn.type = "button";
  prevBtn.innerHTML = PREV_ICON;
  prevBtn.setAttribute("aria-label", "Previous scene");

  const nextBtn = el("button", "intro-btn intro-btn--arrow");
  nextBtn.type = "button";
  nextBtn.innerHTML = NEXT_ICON;
  nextBtn.setAttribute("aria-label", "Next scene");

  const soundBtn = el("button", "intro-btn intro-btn--sound");
  soundBtn.type = "button";
  soundBtn.setAttribute("aria-pressed", "false");

  controls.append(prevBtn, nextBtn, soundBtn);
  bottomBar.append(meta, controls);

  if (captionsBox) {
    hud.append(topBar, captionsBox, bottomBar);
  } else {
    hud.append(topBar, bottomBar);
  }

  rootElement.append(scrim, hud);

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
    if (!captionsBox) return;
    captionsBox.classList.remove("is-visible");
    captionsBox.classList.add("is-leaving");
  };

  const renderSceneOverlay = (scene) => {
    if (!captionsBox || !scene) return;
    captionsBox.replaceChildren();
    captionsBox.className = "intro-captions";

    const align = scene.align || "left";
    captionsBox.classList.add(`intro-captions--${align}`);

    if (align === "finale") {
      const finaleWrap = el("div", "intro-finale");

      const flanks = el("div", "intro-finale-flanks");
      const leftFlank = el("div", "intro-finale-flank intro-finale-flank--left");
      leftFlank.append(
        el("span", "intro-finale-tag", scene.leftTag || "TRACK // 01"),
        el("h2", "intro-finale-side-title", scene.leftFlank),
      );

      const rightFlank = el("div", "intro-finale-flank intro-finale-flank--right");
      rightFlank.append(
        el("span", "intro-finale-tag", scene.rightTag || "TRACK // 02"),
        el("h2", "intro-finale-side-title", scene.rightFlank),
        el("span", "intro-finale-underline"),
      );
      flanks.append(leftFlank, rightFlank);

      const bottomBlock = el("div", "intro-finale-bottom");
      bottomBlock.append(el("p", "intro-finale-prompt", scene.centerPrompt));

      const ctaBtn = el("button", "intro-finale-cta");
      ctaBtn.type = "button";
      ctaBtn.innerHTML = `<span>${scene.ctaLabel || "ENTER THE HEIST"}</span>${ARROW_RIGHT_ICON}`;
      ctaBtn.addEventListener("click", () => (onJoin || onSkip)?.());
      bottomBlock.appendChild(ctaBtn);

      finaleWrap.append(flanks, bottomBlock);
      captionsBox.appendChild(finaleWrap);
      return;
    }

    const panel = el("div", "intro-panel");

    if (scene.eyebrow) {
      panel.appendChild(el("p", "intro-eyebrow", scene.eyebrow));
    }

    if (scene.headline) {
      const isHeroTitle = scene.id === "01" || scene.id === "05" || scene.id === "06";
      const h2 = el(
        "h2",
        `intro-headline${isHeroTitle ? " intro-headline--display" : ""}`,
        scene.headline,
      );
      panel.appendChild(h2);
    }

    if (scene.subtitle) {
      panel.appendChild(el("p", "intro-subtitle", scene.subtitle));
    }

    if (scene.body) {
      panel.appendChild(el("p", "intro-body", scene.body));
    }

    if (Array.isArray(scene.columns) && scene.columns.length > 0) {
      const cols = el("div", "intro-columns");
      scene.columns.forEach((col) => {
        const card = el("div", "intro-column-card");
        card.append(
          el("h3", "intro-column-heading", col.heading),
          el("p", "intro-column-text", col.text),
        );
        cols.appendChild(card);
      });
      panel.appendChild(cols);
    }

    if (Array.isArray(scene.rounds) && scene.rounds.length > 0) {
      const rounds = el("div", "intro-rounds");
      scene.rounds.forEach((round) => {
        const row = el("div", "intro-round-card");
        row.append(
          el("span", "intro-round-name", round.name),
          el("span", "intro-round-detail", round.detail),
        );
        rounds.appendChild(row);
      });
      panel.appendChild(rounds);
    }

    if (scene.cue) {
      const cueBtn = el("button", "intro-cue");
      cueBtn.type = "button";
      cueBtn.innerHTML = `<span>${scene.cue}</span>${ARROW_DOWN_ICON}`;
      cueBtn.addEventListener("click", () => onNext?.());
      panel.appendChild(cueBtn);
    }

    captionsBox.appendChild(panel);
  };

  const scheduleCaptions = (scene, { delayMs = 440 } = {}) => {
    clearTimeout(captionTimer);
    captionTimer = 0;
    if (!captionsBox || !scene) return;

    renderSceneOverlay(scene);
    // Force layout flush so opacity: 0 -> 1 & motion states animate cleanly
    void captionsBox.offsetWidth;

    if (delayMs <= 0) {
      requestAnimationFrame(() => {
        captionsBox.classList.remove("is-leaving");
        captionsBox.classList.add("is-visible");
      });
      return;
    }

    captionTimer = setTimeout(() => {
      captionsBox.classList.remove("is-leaving");
      captionsBox.classList.add("is-visible");
    }, delayMs);
  };

  const updateScene = (index, scene, { busy = false } = {}) => {
    const total = padTwo(scenes.length);
    const current = padTwo(index + 1);
    const label = scene.label || scene.title;
    counter.textContent = `${current} / ${total} — ${label}`;

    const align = scene.align || "left";
    scrim.className = `intro-scrim intro-scrim--${align}`;

    segments.forEach((seg, segIdx) => {
      const active = segIdx === index;
      const visited = segIdx < index;
      seg.classList.toggle("is-active", active);
      seg.classList.toggle("is-visited", visited);
      seg.setAttribute("aria-selected", active ? "true" : "false");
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
      clearTimeout(captionTimer);
      window.removeEventListener("keydown", onEscape);
    },
  };
}
