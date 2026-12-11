import { useCallback, useState } from "react";
import TrackBriefingModal from "../../components/TrackBriefingModal";
import WindingPathTracks from "../../components/WindingPathTracks";
import "./Challenges.css";

/**
 * TRACKS section -> appears at #tracks, preview at /?section=tracks
 * Wraps the Dalí winding-path tracks experience, briefing modal,
 * and DARK (#070709) / POSTER (#EFECE4) theme switcher.
 */
export default function Challenges() {
  const [theme, setTheme] = useState("dark");
  const [selectedModalTrack, setSelectedModalTrack] = useState(null);
  const isComic = theme === "comic";

  const handleJumpToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div
      data-theme={isComic ? "comic" : "normal"}
      className={`challenges-tracks-wrap relative w-full max-w-full overflow-x-clip transition-colors duration-500 ${
        isComic ? "bg-[#EFECE4] text-[#1A1A1A]" : "bg-[#070709] text-[#F4F4F5]"
      }`}
    >
      {/* Subtle film-grain texture matching Tracks theme */}
      <div
        className={`film-grain-overlay pointer-events-none absolute inset-0 z-[1] ${
          isComic ? "opacity-[0.04]" : "opacity-[0.03]"
        }`}
        aria-hidden="true"
      />

      {/* Scoped DARK / POSTER toggle inside Tracks stage */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full">
        <div className="sticky top-[calc(var(--nav-h)+0.9rem)] flex justify-end px-4 md:px-10">
          <div
            className={`pointer-events-auto flex items-center rounded-full border p-0.5 font-mono text-[10px] font-bold backdrop-blur-md ${
              isComic
                ? "border-stone-900/30 bg-[#E4DFD3]/90"
                : "border-zinc-800 bg-zinc-950/90"
            }`}
            role="group"
            aria-label="Tracks visual theme"
          >
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`cursor-pointer rounded-full px-3 py-1 transition ${
                !isComic ? "bg-zinc-800 text-white" : "text-stone-700"
              }`}
            >
              DARK
            </button>
            <button
              type="button"
              onClick={() => setTheme("comic")}
              className={`cursor-pointer rounded-full px-3 py-1 transition ${
                isComic ? "bg-[#B8141C] text-white" : "text-zinc-400"
              }`}
            >
              POSTER
            </button>
          </div>
        </div>
      </div>

      <WindingPathTracks
        isComic={isComic}
        onOpenModal={(tr) => setSelectedModalTrack(tr)}
        onJumpToSection={handleJumpToSection}
      />

      <TrackBriefingModal
        track={selectedModalTrack}
        onClose={() => setSelectedModalTrack(null)}
        isComic={isComic}
      />
    </div>
  );
}
