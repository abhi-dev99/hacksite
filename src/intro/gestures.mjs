/**
 * Input gesture detector for the cinematic intro.
 * Emits "next" and "previous" for wheel (~750ms debounce), touch swipe, and keyboard navigation.
 */
export function createGestures(targetElement, onAction) {
  const WHEEL_THRESHOLD = 45;
  const WHEEL_DEBOUNCE_MS = 750;
  const TOUCH_THRESHOLD = 50;
  const WHEEL_RESET_MS = 240;

  let wheelAccum = 0;
  let wheelResetTimer = 0;
  let lastWheelEmitTime = 0;
  let touchStartY = null;
  let touchStartX = null;
  let touchIgnored = false;

  const emit = (direction) => {
    onAction(direction, performance.now());
  };

  const resetWheel = () => {
    wheelAccum = 0;
    clearTimeout(wheelResetTimer);
    wheelResetTimer = 0;
  };

  const onWheel = (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheelEmitTime < WHEEL_DEBOUNCE_MS) {
      resetWheel();
      return;
    }

    const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    const dy = e.deltaY * scale;
    if (!dy) return;

    if (wheelAccum !== 0 && Math.sign(dy) !== Math.sign(wheelAccum)) {
      wheelAccum = 0;
    }

    wheelAccum += dy;
    clearTimeout(wheelResetTimer);
    wheelResetTimer = setTimeout(resetWheel, WHEEL_RESET_MS);

    if (wheelAccum >= WHEEL_THRESHOLD) {
      lastWheelEmitTime = now;
      resetWheel();
      emit("next");
    } else if (wheelAccum <= -WHEEL_THRESHOLD) {
      lastWheelEmitTime = now;
      resetWheel();
      emit("previous");
    }
  };

  const onTouchStart = (e) => {
    if (e.touches.length !== 1) {
      touchIgnored = true;
      return;
    }
    const target = e.target;
    touchIgnored = Boolean(target?.closest?.("button, a"));
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchIgnored || touchStartY === null || e.changedTouches.length === 0) {
      touchStartY = null;
      touchStartX = null;
      touchIgnored = false;
      return;
    }

    const endY = e.changedTouches[0].clientY;
    const endX = e.changedTouches[0].clientX;
    const dy = touchStartY - endY;
    const dx = touchStartX - endX;

    touchStartY = null;
    touchStartX = null;
    touchIgnored = false;

    if (Math.abs(dy) >= TOUCH_THRESHOLD && Math.abs(dy) > Math.abs(dx)) {
      emit(dy > 0 ? "next" : "previous");
    }
  };

  const onKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    const isInteractive = Boolean(e.target?.closest?.("button, a, input, select, textarea"));

    if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      emit("next");
    } else if ((e.code === "Space" || e.key === " ") && !isInteractive) {
      e.preventDefault();
      emit("next");
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      emit("previous");
    }
  };

  targetElement.addEventListener("wheel", onWheel, { passive: false });
  targetElement.addEventListener("touchstart", onTouchStart, { passive: true });
  targetElement.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("keydown", onKeyDown);

  return {
    destroy() {
      resetWheel();
      targetElement.removeEventListener("wheel", onWheel);
      targetElement.removeEventListener("touchstart", onTouchStart);
      targetElement.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    },
  };
}
