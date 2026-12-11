/**
 * Synthesized ~1.8s Web Audio API spotlight reveal sound for the Hero section.
 * Uses only scheduled AudioParam ramps through a master gain + DynamicsCompressor.
 */

let ctx = null;
let masterGain = null;
let activeNodes = [];
let cleanupTimer = 0;
let removeGestureListeners = null;
let startedForRun = false;

function isSoundDisabled() {
  try {
    return localStorage.getItem("vaultIntroSound") === "off";
  } catch {
    return false;
  }
}

function createNoiseBuffer(audioCtx, durationSec) {
  const length = Math.max(1, Math.floor(audioCtx.sampleRate * durationSec));
  const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function stopNodes() {
  clearTimeout(cleanupTimer);
  cleanupTimer = 0;
  for (const node of activeNodes) {
    try {
      node.stop?.();
    } catch {
      // Node already stopped
    }
    try {
      node.disconnect?.();
    } catch {
      // Ignore disconnect errors
    }
  }
  activeNodes = [];
}

function scheduleTimeline(audioCtx) {
  if (startedForRun) return;
  startedForRun = true;

  const t0 = audioCtx.currentTime + 0.01;
  const master = audioCtx.createGain();
  master.gain.setValueAtTime(0.25, t0);

  const compressor = audioCtx.createDynamicsCompressor();
  master.connect(compressor);
  compressor.connect(audioCtx.destination);
  masterGain = master;

  const noiseBuffer = createNoiseBuffer(audioCtx, 1.5);
  const nodes = [master, compressor];

  // 1. 0.00s relay click: 6ms noise burst (~2kHz bandpass) + 40ms 180Hz square tick
  const clickNoise = audioCtx.createBufferSource();
  clickNoise.buffer = noiseBuffer;
  const clickFilter = audioCtx.createBiquadFilter();
  clickFilter.type = "bandpass";
  clickFilter.frequency.setValueAtTime(2000, t0);
  clickFilter.Q.setValueAtTime(1.8, t0);
  const clickNoiseGain = audioCtx.createGain();
  clickNoiseGain.gain.setValueAtTime(0.65, t0);
  clickNoiseGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.012);
  clickNoise.connect(clickFilter);
  clickFilter.connect(clickNoiseGain);
  clickNoiseGain.connect(master);
  clickNoise.start(t0, 0, 0.012);
  nodes.push(clickNoise, clickFilter, clickNoiseGain);

  const tickOsc = audioCtx.createOscillator();
  tickOsc.type = "square";
  tickOsc.frequency.setValueAtTime(180, t0);
  const tickGain = audioCtx.createGain();
  tickGain.gain.setValueAtTime(0.28, t0);
  tickGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.04);
  tickOsc.connect(tickGain);
  tickGain.connect(master);
  tickOsc.start(t0);
  tickOsc.stop(t0 + 0.045);
  nodes.push(tickOsc, tickGain);

  // 2. 0.00 to 1.50s ballast hum: 55Hz saw + 110Hz sine -> 220Hz lowpass
  const humFilter = audioCtx.createBiquadFilter();
  humFilter.type = "lowpass";
  humFilter.frequency.setValueAtTime(220, t0);
  const humGain = audioCtx.createGain();
  humGain.gain.setValueAtTime(0.0001, t0);
  humGain.gain.linearRampToValueAtTime(0.24, t0 + 0.6);
  humGain.gain.linearRampToValueAtTime(0.0001, t0 + 1.5);
  humFilter.connect(humGain);
  humGain.connect(master);

  const humSaw = audioCtx.createOscillator();
  humSaw.type = "sawtooth";
  humSaw.frequency.setValueAtTime(55, t0);
  humSaw.connect(humFilter);
  humSaw.start(t0);
  humSaw.stop(t0 + 1.55);

  const humSine = audioCtx.createOscillator();
  humSine.type = "sine";
  humSine.frequency.setValueAtTime(110, t0);
  humSine.connect(humFilter);
  humSine.start(t0);
  humSine.stop(t0 + 1.55);
  nodes.push(humSaw, humSine, humFilter, humGain);

  // 3. 0.30s first boom: 70Hz -> 38Hz over 0.5s, ~0.7s exponential decay
  const boom1 = audioCtx.createOscillator();
  boom1.type = "sine";
  boom1.frequency.setValueAtTime(70, t0 + 0.3);
  boom1.frequency.exponentialRampToValueAtTime(38, t0 + 0.8);
  const boom1Gain = audioCtx.createGain();
  boom1Gain.gain.setValueAtTime(0.0001, t0);
  boom1Gain.gain.setValueAtTime(0.55, t0 + 0.3);
  boom1Gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.0);
  boom1.connect(boom1Gain);
  boom1Gain.connect(master);
  boom1.start(t0 + 0.3);
  boom1.stop(t0 + 1.05);
  nodes.push(boom1, boom1Gain);

  // 4. 0.30 to 1.20s sweep: white noise bandpass 300Hz -> 2.5kHz (Q=2), bell gain
  const sweepNoise = audioCtx.createBufferSource();
  sweepNoise.buffer = noiseBuffer;
  const sweepFilter = audioCtx.createBiquadFilter();
  sweepFilter.type = "bandpass";
  sweepFilter.Q.setValueAtTime(2, t0 + 0.3);
  sweepFilter.frequency.setValueAtTime(300, t0 + 0.3);
  sweepFilter.frequency.exponentialRampToValueAtTime(2500, t0 + 1.2);
  const sweepGain = audioCtx.createGain();
  sweepGain.gain.setValueAtTime(0.0001, t0);
  sweepGain.gain.setValueAtTime(0.0001, t0 + 0.3);
  sweepGain.gain.linearRampToValueAtTime(0.08, t0 + 0.75);
  sweepGain.gain.linearRampToValueAtTime(0.0001, t0 + 1.2);
  sweepNoise.connect(sweepFilter);
  sweepFilter.connect(sweepGain);
  sweepGain.connect(master);
  sweepNoise.start(t0 + 0.3, 0, 0.95);
  nodes.push(sweepNoise, sweepFilter, sweepGain);

  // 5. 1.20s second boom (heavier): 60Hz -> 30Hz, ~0.9s decay on HEIST slam
  const boom2 = audioCtx.createOscillator();
  boom2.type = "sine";
  boom2.frequency.setValueAtTime(60, t0 + 1.2);
  boom2.frequency.exponentialRampToValueAtTime(30, t0 + 1.75);
  const boom2Gain = audioCtx.createGain();
  boom2Gain.gain.setValueAtTime(0.0001, t0);
  boom2Gain.gain.setValueAtTime(0.7, t0 + 1.2);
  boom2Gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.1);
  boom2.connect(boom2Gain);
  boom2Gain.connect(master);
  boom2.start(t0 + 1.2);
  boom2.stop(t0 + 2.15);
  nodes.push(boom2, boom2Gain);

  activeNodes = nodes;
  cleanupTimer = setTimeout(stopNodes, 2250);
}

export function cancelRevealSound() {
  try {
    removeGestureListeners?.();
    removeGestureListeners = null;
    clearTimeout(cleanupTimer);
    cleanupTimer = 0;

    if (ctx && masterGain && ctx.state === "running") {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0, now + 0.15);
      cleanupTimer = setTimeout(stopNodes, 170);
    } else {
      stopNodes();
    }
  } catch {
    // Never throw from audio cleanup
  }
}

export function playRevealSound() {
  try {
    if (typeof window === "undefined" || document.hidden || isSoundDisabled()) {
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    removeGestureListeners?.();
    removeGestureListeners = null;
    stopNodes();
    startedForRun = false;

    if (!ctx || ctx.state === "closed") {
      ctx = new AudioCtx();
    }

    const startWall = performance.now();

    const attachFallbackGesture = () => {
      const onGesture = () => {
        removeGestureListeners?.();
        removeGestureListeners = null;
        if (performance.now() - startWall > 1500 || document.hidden || isSoundDisabled()) {
          return;
        }
        ctx
          ?.resume()
          .then(() => {
            if (ctx?.state === "running" && !document.hidden) {
              scheduleTimeline(ctx);
            }
          })
          .catch(() => {});
      };

      const expiryTimer = setTimeout(() => {
        removeGestureListeners?.();
        removeGestureListeners = null;
      }, 1500);

      const events = ["pointerdown", "keydown", "touchstart"];
      for (const evt of events) {
        window.addEventListener(evt, onGesture, { once: true, passive: true });
      }
      removeGestureListeners = () => {
        clearTimeout(expiryTimer);
        for (const evt of events) {
          window.removeEventListener(evt, onGesture);
        }
      };
    };

    if (ctx.state === "running") {
      scheduleTimeline(ctx);
      return;
    }

    if (ctx.state === "suspended") {
      ctx
        .resume()
        .then(() => {
          if (ctx?.state === "running" && !document.hidden) {
            scheduleTimeline(ctx);
          } else {
            attachFallbackGesture();
          }
        })
        .catch(() => {
          attachFallbackGesture();
        });
    }
  } catch {
    // Stay silent if Web Audio is unavailable
  }
}
