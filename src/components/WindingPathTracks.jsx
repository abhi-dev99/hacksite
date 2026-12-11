import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  easeInOut,
} from "framer-motion";
import { ArrowRight, ChevronDown, Lock, Layers } from "lucide-react";

export const HEIST_TRACKS = [
  {
    id: 0,
    code: "01 // TOKYO",
    domain: "FULL-STACK",
    eyebrow: "CLASSIFIED HEIST BRIEFING // 01 // TOKYO — FULL-STACK",
    title: "THE MINT LEDGER",
    briefing:
      "Infiltrate and stabilize a compromised Next.js + FastAPI vault stack. Your agent must trace silent database rollbacks, patch broken auth middlewares, and reconcile schema drift under concurrent transaction bursts.",
    pillar: "01. MUTATION",
    target: "Next.js + FastAPI · Auth & DB Locks",
    extraction: "100% Hidden Suite · <120ms Finality",
    faceSide: "left",
    briefingSide: "right",
    img: "/card-tokyo.png",
    round1Tag: "Fix broken Next.js + FastAPI APIs & DB locks",
    round2Tag: "Survive live multi-service traffic spikes",
    round1:
      "Debug a broken Next.js + FastAPI vault app with silent DB rollbacks, schema drift, and token expiration regressions.",
    round2:
      "Carry your exact frozen Round 1 agent core into a live multi-service API outage with zero manual hotfixes.",
  },
  {
    id: 1,
    code: "02 // BERLIN",
    domain: "DEVOPS",
    eyebrow: "CLASSIFIED HEIST BRIEFING // 02 // BERLIN — DEVOPS",
    title: "ESCAPE ROUTE",
    briefing:
      "Restore a sabotaged deployment pipeline before the Mint perimeter seals. Diagnose multi-stage Docker failures, shadowed environment variables, CrashLoopBackOff pods, and failing CI/CD releases autonomously.",
    pillar: "02. COMPATIBILITY",
    target: "Docker, K8s Pods & CI/CD Pipelines",
    extraction: "Zero-Downtime Rollout · <45s Heal",
    faceSide: "right",
    briefingSide: "left",
    img: "/card-berlin.png",
    round1Tag: "Repair Docker, K8s manifests & CI/CD crashes",
    round2Tag: "Self-heal live cluster chaos under lockdown",
    round1:
      "Fix multi-stage Docker builds, shadowed env vars, CrashLoopBackOff pods, and failing CI/CD pipelines.",
    round2:
      "Recover a live Kubernetes cluster under simulated lockdown while preserving strict service compatibility.",
  },
  {
    id: 2,
    code: "03 // NAIROBI",
    domain: "SECURITY",
    eyebrow: "CLASSIFIED HEIST BRIEFING // 03 // NAIROBI — SECURITY",
    title: "COUNTER-SURVEILLANCE",
    briefing:
      "Sweep obfuscated vault microservices for active wiretaps and privilege leaks. Audit tainted code paths, eliminate RBAC flaws, JWT bypasses, and leaked CI tokens, and issue human-in-the-loop escalation briefs.",
    pillar: "03. ESCALATION",
    target: "RBAC Flaws, JWT & Leaked CI Tokens",
    extraction: "Zero Secret Leaks · Approval Brief",
    faceSide: "left",
    briefingSide: "right",
    img: "/card-nairobi.png",
    round1Tag: "Audit code paths, RBAC flaws & JWT bypasses",
    round2Tag: "Issue human approval briefs on key rotations",
    round1:
      "Detect RBAC flaws, SSRF sinks, JWT bypasses, and leaked CI secrets across obfuscated vault services.",
    round2:
      "Defend live traffic with your frozen agent and trigger structured human escalation before high-risk rotations.",
  },
];

function DossierThumbnail({ track, isComic }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-24 w-32 shrink-0 items-center justify-center rounded-lg border font-mono text-[10px] ${
          isComic
            ? "border-stone-900/30 bg-[#E5E0D3] text-stone-700"
            : "border-zinc-800 bg-[#0D0D12] text-zinc-400"
        }`}
      >
        {track.code}
      </div>
    );
  }

  return (
    <div
      className={`h-24 w-32 shrink-0 overflow-hidden rounded-lg border sm:h-26 sm:w-36 ${
        isComic
          ? "border-2 border-[#1A1A1A] bg-[#18181C]"
          : "border-[#E50914]/40 bg-[#0D0D12]"
      }`}
    >
      <img
        src={track.img}
        alt={track.title}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

// Symmetrical diagonal slant stops aligned to 4x 115vh sections (midpoints: 0.165, 0.50, 0.825)
const DIAGONAL_STOPS = [0, 0.06, 0.27, 0.41, 0.59, 0.74, 0.91, 1];

function TracksWordmark({ isComic }) {
  const outerColor = isComic ? "text-[#141414]" : "text-[#E8E8EC]";
  const innerColor = isComic ? "text-[#B8141C]" : "text-[#C91822]";

  return (
    <div
      className={`font-display flex items-center justify-center text-[14vw] leading-none font-bold tracking-[-0.02em] uppercase select-none lg:text-[15.4vw] ${
        isComic
          ? "drop-shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
          : "drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
      }`}
    >
      <span className="flex items-baseline">
        <span className={outerColor}>TR</span>
        <span className={innerColor}>A</span>
      </span>
      <div className="w-[clamp(135px,15.5vw,215px)] shrink-0" aria-hidden="true" />
      <span className="flex items-baseline">
        <span className={innerColor}>C</span>
        <span className={outerColor}>KS</span>
      </span>
    </div>
  );
}

export default function WindingPathTracks({
  isComic,
  onOpenModal,
  onJumpToSection,
}) {
  const heroTracksRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroTracksRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 28,
    mass: 0.3,
    restDelta: 0.0005,
  });

  // Subtle cursor parallax drift (±8px translation & ±1.5deg tilt)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(rawMouseX, [-1, 1], [-8, 8]), {
    stiffness: 70,
    damping: 24,
  });
  const parallaxY = useSpring(useTransform(rawMouseY, [-1, 1], [-8, 8]), {
    stiffness: 70,
    damping: 24,
  });
  const cursorTiltY = useSpring(useTransform(rawMouseX, [-1, 1], [-1.5, 1.5]), {
    stiffness: 70,
    damping: 24,
  });
  const cursorTiltX = useSpring(useTransform(rawMouseY, [-1, 1], [1.5, -1.5]), {
    stiffness: 70,
    damping: 24,
  });

  useEffect(() => {
    const onMove = (e) => {
      rawMouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawMouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawMouseX, rawMouseY]);

  const easeOpts = { ease: easeInOut, clamp: true };

  // Full uncropped Dalí face centered in opposite half (±25vw) with subtle ±1.5vw cinematic pan
  const desktopPortraitX = useTransform(
    smoothProgress,
    DIAGONAL_STOPS,
    ["0vw", "0vw", "-26.5vw", "-23.5vw", "26.5vw", "23.5vw", "-26.5vw", "-24.5vw"],
    easeOpts
  );

  const mobilePortraitX = useTransform(
    smoothProgress,
    DIAGONAL_STOPS,
    ["0vw", "0vw", "-12vw", "-10vw", "12vw", "10vw", "-12vw", "-10vw"],
    easeOpts
  );

  // Subtle vertical parallax drift (+4vh -> -2vh) tuned so top red hood stays cleanly framed at 1.96x–2.02x
  const desktopPortraitY = useTransform(
    smoothProgress,
    DIAGONAL_STOPS,
    ["0vh", "0vh", "4vh", "-2vh", "4vh", "-2vh", "4vh", "-1vh"],
    easeOpts
  );

  const mobilePortraitY = useTransform(
    smoothProgress,
    DIAGONAL_STOPS,
    ["0vh", "0vh", "2vh", "-2vh", "2vh", "-2vh", "2vh", "-1vh"],
    easeOpts
  );

  // Hero 1.16x -> deeper commanding full uncropped 1.96x–2.02x breath across Track holds
  const desktopPortraitScale = useTransform(
    smoothProgress,
    DIAGONAL_STOPS,
    [1.16, 1.16, 1.96, 2.02, 1.96, 2.02, 1.96, 2.02],
    easeOpts
  );

  const mobilePortraitScale = useTransform(
    smoothProgress,
    DIAGONAL_STOPS,
    [1.0, 1.0, 1.08, 1.12, 1.08, 1.12, 1.08, 1.12],
    easeOpts
  );

  const mobilePortraitOpacity = useTransform(
    smoothProgress,
    [0, 0.08, 0.22],
    [1, 0.85, 0.24],
    easeOpts
  );

  // Synced Hero TRACKS & bottom caption opacity driven by smoothProgress for symmetrical reverse return
  const tracksBgOpacity = useTransform(
    smoothProgress,
    [0, 0.14],
    [1, 0],
    easeOpts
  );
  const tracksBgScale = useTransform(
    smoothProgress,
    [0, 0.14],
    [1, 1.04],
    easeOpts
  );

  const heroCueOpacity = useTransform(
    smoothProgress,
    [0, 0.05],
    [1, 0],
    easeOpts
  );
  const heroCuePointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.05 ? "none" : "auto"
  );
  const heroCueVisibility = useTransform(smoothProgress, (v) =>
    v > 0.05 ? "hidden" : "visible"
  );

  return (
    <section
      id="tracks"
      ref={heroTracksRef}
      className="relative w-full max-w-full overflow-x-clip"
    >
      {/* PERSISTENT FULL-SCREEN 100VH STICKY STAGE (Full viewport height, top hood uncropped) */}
      <div
        className="pointer-events-none sticky top-0 z-0 flex h-screen w-full max-w-full items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {/* Static deep-crimson atmospheric radial aura for rich poster depth (no flash/pulse) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: isComic
              ? "radial-gradient(ellipse 48% 52% at 50% 48%, rgba(184, 20, 28, 0.12), rgba(184, 20, 28, 0.03) 52%, transparent 74%)"
              : "radial-gradient(ellipse 48% 52% at 50% 48%, rgba(165, 16, 26, 0.14), rgba(165, 16, 26, 0.04) 52%, transparent 74%)",
          }}
        />

        {/* Static deep-crimson / warm archival radial depth aura anchored behind portrait position (z-[2], non-flashing) */}
        <motion.div
          style={{
            x: isDesktop ? desktopPortraitX : "0vw",
            y: isDesktop ? desktopPortraitY : "0vh",
            z: 0,
          }}
          className="will-change-transform pointer-events-none absolute inset-0 z-[2]"
        >
          <div
            className="h-full w-full"
            style={{
              background: isComic
                ? "radial-gradient(ellipse 38% 46% at 50% 48%, rgba(20, 20, 20, 0.08), rgba(184, 20, 28, 0.06) 44%, transparent 72%)"
                : "radial-gradient(ellipse 38% 46% at 50% 48%, rgba(165, 16, 26, 0.18), rgba(165, 16, 26, 0.05) 44%, transparent 72%)",
            }}
          />
        </motion.div>

        {/* SPLIT "TRACKS" TYPOGRAPHY HUGGING THE CENTER HOOD (z-[5]) */}
        <motion.div
          style={{
            opacity: tracksBgOpacity,
            scale: tracksBgScale,
          }}
          className="will-change-transform pointer-events-none absolute inset-0 z-[5] flex items-center justify-center overflow-hidden px-4"
        >
          <TracksWordmark isComic={isComic} />
        </motion.div>

        {/* FULL UNCROPPED DALÍ PORTRAIT LAYER (z-[10], centered inside opposite half ±25vw @ 1.96x-2.02x) */}
        <motion.div
          style={{
            x: isDesktop ? desktopPortraitX : mobilePortraitX,
            y: isDesktop ? desktopPortraitY : mobilePortraitY,
            z: 0,
            scale: isDesktop ? desktopPortraitScale : mobilePortraitScale,
            opacity: isDesktop ? 1 : mobilePortraitOpacity,
            transformOrigin: "center 45%",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          className="will-change-transform relative z-[10] flex aspect-[555/671] h-[44vh] max-w-[54vw] items-center justify-center sm:h-[50vh] sm:max-w-[42vw] lg:h-[58vh] lg:max-w-none"
        >
          <motion.div
            style={{
              x: parallaxX,
              y: parallaxY,
              rotateX: cursorTiltX,
              rotateY: cursorTiltY,
            }}
            className="will-change-transform relative h-full w-full"
          >
            <div className="animate-portrait-breathe relative h-full w-full">
              {/* Soft elliptical radial feathering so full hood dissolves cleanly with zero rectangular box edges */}
              <div
                className="relative h-full w-full"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 46% 48% at 50% 48%, #000 54%, rgba(0,0,0,0.78) 72%, transparent 92%)",
                  maskImage:
                    "radial-gradient(ellipse 46% 48% at 50% 48%, #000 54%, rgba(0,0,0,0.78) 72%, transparent 92%)",
                }}
              >
                <img
                  src="/dali-mask.png"
                  alt="Money Heist Dalí Portrait"
                  className="h-full w-full object-contain object-center"
                  style={{
                    filter: isComic
                      ? "contrast(1.1) brightness(0.98) saturate(0.95)"
                      : "contrast(1.22) brightness(0.86) saturate(1.06)",
                  }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Static ultra-subtle cinematic film-grain texture on the poster stage (z-[14]) */}
        <div className="film-grain-overlay pointer-events-none absolute inset-0 z-[14] opacity-[0.045]" />

        {/* SOFT TOP & BOTTOM EDGE VIGNETTE FADE */}
        <div
          className="pointer-events-none absolute inset-0 z-[15]"
          style={{
            background: isComic
              ? "linear-gradient(to bottom, #EFECE4 0%, transparent 12%, transparent 88%, #EFECE4 100%)"
              : "linear-gradient(to bottom, #070709 0%, transparent 12%, transparent 88%, #070709 100%)",
          }}
        />

        {/* STICKY HERO BOTTOM CAPTION & SCROLL CUE (Hidden cleanly past 0.04 so it never lingers on Tracks) */}
        <motion.div
          style={{
            opacity: heroCueOpacity,
            pointerEvents: heroCuePointerEvents,
            visibility: heroCueVisibility,
          }}
          className="absolute inset-x-0 bottom-8 z-[18] flex flex-col items-center gap-3 px-6 text-center"
        >
          <p
            className={`max-w-lg rounded-full px-4 py-1.5 font-mono text-[11px] backdrop-blur-sm sm:text-xs ${
              isComic
                ? "bg-[#EFECE4]/85 text-stone-800"
                : "bg-[#070709]/80 text-zinc-300"
            }`}
          >
            MONEY HEIST: REVERSE ENGINEERING · VIT × CCOEW MLSC
          </p>
          <button
            type="button"
            onClick={() => onJumpToSection("track-0")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[11px] font-bold tracking-widest uppercase backdrop-blur-md transition ${
              isComic
                ? "border-[#1A1A1A] bg-[#EFECE4]/90 text-[#1A1A1A] hover:bg-[#B8141C] hover:text-white"
                : "border-white/15 bg-[#070709]/85 text-zinc-200 hover:border-[#E50914] hover:text-white"
            }`}
          >
            <span>SCROLL TO INFILTRATE</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#E50914]" />
          </button>
        </motion.div>
      </div>

      {/* NORMAL VERTICAL DOCUMENT FLOW FOREGROUND (4x equal 115vh stages inside #tracks) */}
      <div className="relative z-20 -mt-[100vh] w-full max-w-full">
        {/* Intro runway spacer matching sticky Hero TRACKS overlay */}
        <div aria-hidden="true" className="min-h-[115vh] w-full py-12" />

        {/* 3 Equal 115vh Track Sections symmetrical in forward & reverse scroll */}
        <div id="tracks-list" className="relative w-full max-w-full">

          {HEIST_TRACKS.map((track) => {
            const isCardRight = track.briefingSide === "right";
            return (
              <section
                key={track.id}
                id={`track-${track.id}`}
                className="mx-auto flex min-h-[115vh] w-full max-w-7xl items-center px-6 py-12 md:px-12"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={`${
                    isCardRight ? "ml-auto" : "mr-auto"
                  } w-full max-w-[560px] lg:w-[46%]`}
                >
                  <div
                    className={`group relative space-y-4 overflow-hidden rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 sm:p-7 ${
                      isComic
                        ? "border-2 border-[#1A1A1A] bg-[#F8F5EE]/95 text-[#1A1A1A] shadow-[8px_8px_0_#B8141C] hover:shadow-[10px_10px_0_#1A1A1A]"
                        : "border-white/10 bg-white/[0.03] text-white shadow-[0_24px_60px_rgba(0,0,0,0.65)] hover:border-[#E50914]/50 hover:bg-white/[0.05] hover:shadow-[0_24px_65px_rgba(229,9,20,0.12)]"
                    }`}
                  >
                    {/* Top & Left Crimson Accent Highlights on Hover */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity duration-300 group-hover:opacity-100 ${
                        isComic
                          ? "bg-gradient-to-r from-[#B8141C] via-[#B8141C]/60 to-transparent"
                          : "bg-gradient-to-r from-[#E50914] via-[#E50914]/50 to-transparent"
                      }`}
                    />
                    <div
                      className={`pointer-events-none absolute inset-y-6 left-0 w-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                        isComic
                          ? "bg-gradient-to-b from-[#B8141C] to-transparent"
                          : "bg-gradient-to-b from-[#E50914] to-transparent"
                      }`}
                    />

                    {/* Crisp Index Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-[2px] w-6 shrink-0 ${
                            isComic ? "bg-[#B8141C]" : "bg-[#E50914]"
                          }`}
                        />
                        <span
                          className={`font-mono text-xs font-bold tracking-[0.2em] uppercase ${
                            isComic ? "text-[#B8141C]" : "text-[#E50914]"
                          }`}
                        >
                          {track.code}
                        </span>
                      </div>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase ${
                          isComic
                            ? "border-[#1A1A1A]/30 bg-[#E5E0D3] text-[#1A1A1A]"
                            : "border-white/10 bg-white/[0.04] text-zinc-300"
                        }`}
                      >
                        {track.domain}
                      </span>
                    </div>

                    {/* Condensed High-Contrast Display Title */}
                    <h2 className="font-display text-4xl leading-[0.94] font-extrabold tracking-tight uppercase sm:text-5xl xl:text-[3.45rem]">
                      {track.title}
                    </h2>

                    {/* Clean Readable Description */}
                    <p
                      className={`text-xs leading-relaxed sm:text-sm ${
                        isComic ? "text-[#1A1A1A]/85" : "text-white/85"
                      }`}
                    >
                      {track.briefing}
                    </p>

                    {/* Sharp TARGET & EXTRACTION Metadata Pills */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div
                        className={`rounded-md border px-3 py-2 ${
                          isComic
                            ? "border-stone-900/20 bg-[#E5E0D3]/85"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <div
                          className={`font-mono text-[9px] font-bold tracking-widest uppercase ${
                            isComic ? "text-[#B8141C]" : "text-[#FF4750]"
                          }`}
                        >
                          TARGET
                        </div>
                        <div className="mt-0.5 truncate text-xs font-semibold">
                          {track.target}
                        </div>
                      </div>

                      <div
                        className={`rounded-md border px-3 py-2 ${
                          isComic
                            ? "border-stone-900/20 bg-[#E5E0D3]/85"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <div
                          className={`font-mono text-[9px] font-bold tracking-widest uppercase ${
                            isComic ? "text-[#B8141C]" : "text-[#10B981]"
                          }`}
                        >
                          EXTRACTION
                        </div>
                        <div className="mt-0.5 truncate text-xs font-semibold">
                          {track.extraction}
                        </div>
                      </div>
                    </div>

                    {/* Compact Preview + Round 01 / Round 02 Summary */}
                    <div
                      className={`flex flex-col gap-3 border-y py-3 sm:flex-row sm:items-center ${
                        isComic ? "border-stone-900/20" : "border-white/10"
                      }`}
                    >
                      <DossierThumbnail track={track} isComic={isComic} />

                      <div className="min-w-0 flex-1 space-y-2 text-xs">
                        <div className="flex items-start gap-2">
                          <Layers
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isComic ? "text-[#B8141C]" : "text-[#E50914]"
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="font-mono text-[10px] font-bold uppercase opacity-65">
                              ROUND 01 // ONLINE SCREENING
                            </div>
                            <div className="font-medium">{track.round1Tag}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Lock
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isComic ? "text-[#B8141C]" : "text-[#E50914]"
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="font-mono text-[10px] font-bold uppercase opacity-65">
                              ROUND 02 // FROZEN AGENT FINALE
                            </div>
                            <div className="font-medium">{track.round2Tag}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenModal(track)}
                          className={`group/btn inline-flex cursor-pointer items-center gap-2 rounded-sm px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition active:scale-[0.98] ${
                            isComic
                              ? "border-2 border-[#1A1A1A] bg-[#B8141C] shadow-[4px_4px_0_#1A1A1A] hover:bg-[#9E1017]"
                              : "bg-[#E50914] hover:bg-[#c80812]"
                          }`}
                        >
                          <span>OPEN BRIEFING</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                        </button>

                        <span
                          className={`font-mono text-[10px] font-bold tracking-widest uppercase ${
                            isComic ? "text-[#B8141C]" : "text-zinc-400"
                          }`}
                        >
                          {track.pillar}
                        </span>
                      </div>

                      <div
                        className={`font-mono text-[11px] font-bold tracking-widest uppercase ${
                          isComic ? "text-stone-600" : "text-zinc-400"
                        }`}
                      >
                        0{track.id + 1} / 03
                      </div>
                    </div>
                  </div>
                </motion.div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
