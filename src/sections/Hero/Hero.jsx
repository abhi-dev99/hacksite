import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Calendar, Code2, RotateCcw, Trophy, Users } from "lucide-react";
import { useReducedMotion } from "../Timeline/components/useReducedMotion";
import { heroContent } from "./heroContent";
import { cancelRevealSound, playRevealSound } from "./revealSound";
import "./Hero.css";

const STAT_ICONS = {
  calendar: Calendar,
  users: Users,
  code: Code2,
  trophy: Trophy,
};

function readIntroSeen() {
  try {
    return localStorage.getItem("vaultIntroSeen") === "1";
  } catch {
    return false;
  }
}

/**
 * HERO section → appears at #home, preview at /?section=home
 */
export default function Hero({
  onReplayIntro,
  skipBlackCover = false,
  isActive = true,
} = {}) {
  const reducedMotion = useReducedMotion();
  const [speedFactor] = useState(() => (readIntroSeen() ? 0.6 : 1));
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 699px)").matches : false,
  );
  const [figuresReady, setFiguresReady] = useState(false);
  const [revealDone, setRevealDone] = useState(false);
  const isAnimating = !reducedMotion && !revealDone;
  const figuresImgRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 699px)");
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Decode figures cleanly off-paint before revealing so half-decoded images never show
  const figuresSrc = isMobile ? heroContent.media.figures.mobile : heroContent.media.figures.desktop;
  const backdropSrc = isMobile
    ? heroContent.media.backdrop.mobile
    : heroContent.media.backdrop.desktop;

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = figuresSrc;

    const markReady = () => {
      if (active) setFiguresReady(true);
    };

    if (typeof img.decode === "function") {
      img.decode().then(markReady, () => {
        if (img.complete && img.naturalWidth > 0) markReady();
      });
    } else {
      img.onload = markReady;
    }

    return () => {
      active = false;
    };
  }, [figuresSrc]);

  // Play spotlight reveal audio on initial full-speed visit; stop on hide/unmount
  useEffect(() => {
    if (!isActive || reducedMotion || speedFactor < 1) return undefined;

    playRevealSound();
    const onVisibility = () => {
      if (document.hidden) cancelRevealSound();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cancelRevealSound();
    };
  }, [isActive, reducedMotion, speedFactor]);

  // Drop will-change after reveal completes and mark intro seen for repeat visits
  useEffect(() => {
    if (!isActive || reducedMotion) return undefined;

    const totalMs = Math.round(1900 * speedFactor);
    const timer = setTimeout(() => {
      setRevealDone(true);
      try {
        localStorage.setItem("vaultIntroSeen", "1");
      } catch {
        // Ignore storage errors
      }
    }, totalMs);

    return () => clearTimeout(timer);
  }, [isActive, reducedMotion, speedFactor]);

  const handleExplore = () => {
    const nextSection = document.getElementById(heroContent.scrollExplore.targetId);
    if (!nextSection) return;
    nextSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      className={`hero${reducedMotion ? " is-reduced-motion" : ""}${isAnimating ? " is-animating" : ""}${figuresReady ? " is-figures-ready" : ""}`}
      style={{ "--hero-speed": speedFactor }}
      aria-labelledby="hero-title"
    >
      <div className="hero-backdrop" aria-hidden="true">
        <img
          className="hero-backdrop-img"
          src={backdropSrc}
          width={heroContent.media.backdrop.width}
          height={heroContent.media.backdrop.height}
          alt=""
          fetchPriority="high"
        />
        <div className="hero-beam-glow" />
        <img
          ref={figuresImgRef}
          className="hero-figures-img"
          src={figuresSrc}
          width={heroContent.media.figures.width}
          height={heroContent.media.figures.height}
          alt=""
          fetchPriority="high"
        />
        <div className="hero-scrim" />
      </div>

      {!reducedMotion && !skipBlackCover ? <div className="hero-black-cover" aria-hidden="true" /> : null}

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow hero-stagger hero-stagger--1">
            <span>{heroContent.eyebrow}</span>
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-row">
              <span className="hero-title-primary hero-stagger hero-stagger--2">
                {heroContent.title.primary}
              </span>
              <span className="hero-title-heist hero-stagger hero-stagger--3">
                {heroContent.title.highlight}
                <span className="hero-heist-flash" aria-hidden="true" />
              </span>
            </span>
            <span className="hero-title-sub hero-stagger hero-stagger--4">
              {heroContent.title.subtitle}
            </span>
          </h1>

          <p className="hero-tagline hero-stagger hero-stagger--5">{heroContent.tagline}</p>

          <div className="hero-actions hero-stagger hero-stagger--6">
            <a className="hero-cta" href={heroContent.cta.href}>
              <span>{heroContent.cta.label}</span>
              <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
            {typeof onReplayIntro === "function" && (
              <button
                type="button"
                className="hero-replay-btn"
                onClick={onReplayIntro}
              >
                <RotateCcw size={15} strokeWidth={2.1} aria-hidden="true" />
                <span>{heroContent.replayLabel}</span>
              </button>
            )}
          </div>
        </div>

        <div className="hero-bottom">
          <ul
            className="hero-stats hero-stagger hero-stagger--7"
            aria-label="Hackathon highlights"
          >
            {heroContent.stats.map((item) => {
              const Icon = STAT_ICONS[item.icon];
              return (
                <li key={item.id} className="hero-stat">
                  {Icon ? <Icon className="hero-stat-icon" size={24} strokeWidth={1.75} aria-hidden="true" /> : null}
                  <div className="hero-stat-text">
                    {item.prefix ? <span className="hero-stat-prefix">{item.prefix}</span> : null}
                    <span className="hero-stat-value">{item.value}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="hero-scroll hero-stagger hero-stagger--8"
            onClick={handleExplore}
          >
            <span>{heroContent.scrollExplore.label}</span>
            <span className="hero-scroll-circle" aria-hidden="true">
              <ArrowDown size={15} strokeWidth={2} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
