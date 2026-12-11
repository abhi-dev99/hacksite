import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import FlickeringLampOverlay from './FlickeringLampOverlay';
import FloatingCashLayer from './FloatingCashLayer';

export default function HideoutFaqScene({
  onOpenRegister,
  onScrollToCaseFiles,
}) {
  return (
    <section
      id="top"
      className="relative min-h-screen pt-[72px] pb-16 flex flex-col justify-center overflow-hidden border-b border-white/[0.08]"
    >
      {/* ==================== ENHANCED REFERENCE SCENE BACKDROP ==================== */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#040405]">
        <img
          src="/images/hideout-scene-study.jpg?v=3"
          alt="Money Heist hideout study room with masked operative, cash stacks, hanging lamp, arched window, and evidence board"
          className="w-full h-full object-cover object-center select-none contrast-[1.22] saturate-[1.28] brightness-[0.96]"
        />

        {/* Subtle Edge Vignettes & Center Readability Scrim */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 36% 48% at 57% 46%, rgba(4,4,5,0.62) 0%, rgba(4,4,5,0.25) 60%, transparent 100%), linear-gradient(180deg, rgba(4,4,5,0.72) 0%, transparent 18%, transparent 80%, #040405 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,4,5,0.76) 0%, rgba(4,4,5,0.56) 50%, rgba(4,4,5,0.92) 100%)',
          }}
        />

        {/* Natural Soft Flickering Lamp Glow */}
        <FlickeringLampOverlay />

        {/* Sharpened Money Heist Crimson Atmospheric Accent */}
        <div
          className="absolute inset-0 pointer-events-none z-[6]"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 14% 58%, rgba(196, 12, 22, 0.2) 0%, transparent 72%), radial-gradient(ellipse 42% 38% at 86% 78%, rgba(196, 12, 22, 0.16) 0%, transparent 70%)',
          }}
        />

        {/* Subtle Film Grain */}
        <div className="bg-film-grain absolute inset-0" />
      </div>

      {/* Falling Cash pushed into the background behind title & controls */}
      <FloatingCashLayer />

      {/* ==================== CLEAN HERO FOREGROUND ==================== */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col items-center text-center lg:pl-[33%] lg:pr-[17%]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="w-full max-w-xl flex flex-col items-center text-center"
          >
            {/* Small Case-File Stamp Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-5 px-3 py-1 rounded-[4px] bg-[#0e0708]/90 border border-[#c40c16]/65 shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              <span className="heist-hazard-stripes" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f3ede4]">
                DIR-00 // EXPEDIENTE B4
              </span>
            </div>

            {/* Flanking Hairline Eyebrow + Bold Stencil Headline matching Reference Image */}
            <h1 className="w-full flex flex-col items-center select-none">
              <span className="flex items-center justify-center gap-4 w-full max-w-md mb-1.5">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/60" />
                <span className="font-sans text-xs sm:text-sm md:text-[15px] font-semibold tracking-[0.42em] uppercase text-[#f6f3ee] whitespace-nowrap">
                  FREQUENTLY ASKED
                </span>
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/60" />
              </span>

              <span className="block font-heist-stencil text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] leading-[0.88] tracking-[0.04em] heist-title-crimson">
                QUESTIONS
              </span>
            </h1>

            {/* Centered Sub-tagline matching Reference Image */}
            <p className="mt-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#ebe6de]">
              GOT QUESTIONS? WE&apos;VE GOT{' '}
              <span className="text-[#dc1420] font-bold">ANSWERS.</span>
            </p>

            {/* Reference-Styled Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onScrollToCaseFiles}
                className="btn-heist-primary group inline-flex items-center gap-2 px-6 py-3"
              >
                <span>Open Case File</span>
                <ArrowRight className="w-4 h-4 text-white stroke-[2.1] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenRegister}
                className="btn-heist-secondary group inline-flex items-center gap-2 px-6 py-3"
              >
                <span>Enlist Your Squad</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Hotspot over the Red "LA CASA DE PAPEL" Desk Folder */}
      <button
        type="button"
        onClick={onScrollToCaseFiles}
        className="hidden md:inline-flex items-center gap-2.5 absolute bottom-5 left-[56%] -translate-x-1/2 z-30 btn-heist-secondary px-5 py-2.5 cursor-pointer group"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#dc1420] opacity-85" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#dc1420]" />
        </span>
        <span>Inspect Unsolved File</span>
        <ArrowRight className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </section>
  );
}
