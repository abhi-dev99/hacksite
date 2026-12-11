import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Lock, Layers } from "lucide-react";

export default function TrackBriefingModal({ track, onClose, isComic }) {
  return (
    <AnimatePresence>
      {track && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.93, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.93, y: 16, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg rounded-xl border p-6 shadow-2xl ${
              isComic
                ? "border-2 border-[#1A1A1A] bg-[#EFECE4] text-[#1A1A1A] shadow-[8px_8px_0_#B8141C]"
                : "border-[#E50914]/70 bg-[#141418] text-white"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close briefing modal"
              className={`absolute top-4 right-4 cursor-pointer rounded-full p-1.5 transition ${
                isComic
                  ? "bg-stone-900/10 text-stone-800 hover:bg-stone-900/20"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className={`font-mono text-xs font-bold tracking-wider ${
                isComic ? "text-[#B8141C]" : "text-[#FF4750]"
              }`}
            >
              {track.code} // {track.domain}
            </span>
            <h3 className="mt-1 text-2xl font-black uppercase tracking-tight">
              {track.shortTitle || track.title}
            </h3>

            <div className="mt-4 space-y-3 text-xs">
              <div
                className={`rounded-lg border p-3.5 ${
                  isComic
                    ? "border-stone-900/25 bg-[#F7F3EA]"
                    : "border-zinc-800 bg-black/60"
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono font-bold">
                  <Layers className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>ROUND 01 // ONLINE SCREENING</span>
                </div>
                <p
                  className={`mt-1.5 leading-relaxed ${
                    isComic ? "text-stone-700" : "text-zinc-400"
                  }`}
                >
                  {track.round1}
                </p>
              </div>

              <div
                className={`rounded-lg border p-3.5 ${
                  isComic
                    ? "border-[#B8141C]/50 bg-[#F7F3EA]"
                    : "border-[#E50914]/35 bg-black/60"
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono font-bold">
                  <Lock className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>ROUND 02 // OFFLINE FINALE (SAME FROZEN AGENT)</span>
                </div>
                <p
                  className={`mt-1.5 leading-relaxed ${
                    isComic ? "text-stone-700" : "text-zinc-400"
                  }`}
                >
                  {track.round2}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className={`mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition ${
                isComic
                  ? "border-2 border-[#1A1A1A] bg-[#B8141C] hover:bg-[#991017]"
                  : "bg-[#E50914] hover:bg-[#c80812]"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" /> LOCK IN{" "}
              {track.shortTitle || track.title}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
