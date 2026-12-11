import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Plus } from 'lucide-react';
import { FAQ_DOSSIERS } from '../data/faqData';

const FEATURED_HERO_QUESTIONS = FAQ_DOSSIERS.slice(0, 6);

export default function HideoutHero({
  onOpenDossierAtIndex,
  onScrollToFile,
}) {
  return (
    <section
      id="top"
      className="relative min-h-screen pt-24 pb-12 flex flex-col justify-between overflow-hidden border-b border-white/[0.08]"
    >
      {/* Background Study Room graded to match warm sepia-noir + Money Heist crimson */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="/images/hideout-hero.jpg"
          alt="Masked figure inside the Money Heist study room with blueprints, cash, and red telephone"
          className="w-full h-full object-cover object-left md:object-center opacity-75 will-change-transform sepia-[0.22] contrast-[1.08] brightness-[0.82]"
          initial={{ scale: 1.07, x: 10 }}
          animate={{
            scale: [1.03, 1.08, 1.03],
            x: [0, -8, 0],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Deep Obsidian Vignette & Center Readability Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 54% 48%, rgba(8, 6, 6, 0.72) 0%, rgba(5, 5, 6, 0.88) 65%, #050506 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,5,6,0.85) 0%, transparent 24%, transparent 76%, #050506 100%)',
          }}
        />

        {/* Warm Edison Lamp Glow (Top Right) + Deep Crimson Wash */}
        <div
          className="absolute -top-12 right-[14%] w-[420px] h-[420px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 152, 68, 0.14) 0%, rgba(168, 13, 21, 0.08) 45%, transparent 72%)',
            filter: 'blur(36px)',
          }}
        />
        <motion.div
          className="absolute top-0 left-[22%] w-[340px] h-full rotate-[20deg] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(168, 13, 21, 0.24) 0%, transparent 75%)',
            filter: 'blur(52px)',
          }}
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="bg-film-grain absolute inset-0" />
      </div>

      {/* Centered Editorial Hero Matching First Reference Image */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-10 my-auto pt-4 pb-6 flex flex-col items-center text-center">
        {/* Flanking Hairline Eyebrow: — FREQUENTLY ASKED — */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-center gap-4 w-full max-w-md mb-2"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/40" />
          <span className="font-sans text-xs sm:text-sm tracking-[0.38em] uppercase text-[#e7e2da]">
            FREQUENTLY ASKED
          </span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/40" />
        </motion.div>

        {/* Bold Condensed Crimson Headline: QUESTIONS */}
        <motion.h1
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-heist-display text-6xl sm:text-8xl lg:text-[6.25rem] leading-[0.88] text-[#b5121b] tracking-[0.04em] select-none"
          style={{
            textShadow: '0 8px 32px rgba(0, 0, 0, 0.85)',
          }}
        >
          QUESTIONS
        </motion.h1>

        {/* Sub-tagline matching reference image */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-2 font-mono text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#d8d3ca]"
        >
          GOT QUESTIONS? WE&apos;VE GOT{' '}
          <span className="text-[#c4161f] font-semibold">ANSWERS.</span>
        </motion.p>

        {/* Sleek Crimson-Edged Preview List matching reference image (click jumps straight into the open file camera pan!) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-8 w-full max-w-2xl space-y-2.5 text-left"
        >
          {FEATURED_HERO_QUESTIONS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onOpenDossierAtIndex(idx)}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.36 + idx * 0.05 }}
              className="group w-full flex items-center justify-between gap-4 px-5 py-3.5 bg-[#0c0808]/82 backdrop-blur-sm border border-[#a80d15]/30 border-l-[3px] border-l-[#b5121b] hover:bg-[#170b0c]/92 hover:border-[#c4161f]/65 transition-all duration-200"
            >
              <span className="text-xs sm:text-sm font-medium text-[#e7e2da] group-hover:text-white tracking-wide truncate">
                {item.question}
              </span>
              <Plus className="w-4 h-4 text-[#c4161f] shrink-0 transition-transform duration-300 group-hover:rotate-90 group-hover:text-white" />
            </motion.button>
          ))}
        </motion.div>

        {/* Classy Editorial Trigger to Launch Full File Tour */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-7"
        >
          <button
            type="button"
            onClick={() => onOpenDossierAtIndex(0)}
            className="btn-heist-primary group inline-flex items-center gap-3 px-7 py-3.5"
          >
            <span>Open Case File Tour</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={onScrollToFile}
            className="btn-heist-link inline-flex items-center gap-2"
          >
            <span>Scroll to Dossier</span>
            <ArrowDown className="w-3 h-3" />
          </button>
        </motion.div>
      </div>

      {/* Minimal Bottom Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between text-[11px] font-mono text-[#7c766f]">
        <span>VIT × CCOEW // HIDEOUT BRIEFING</span>
        <button
          type="button"
          onClick={onScrollToFile}
          className="inline-flex items-center gap-2 hover:text-[#f3efe8] transition"
        >
          <span>SCROLL TO OPEN DOSSIER</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#c4161f]" />
        </button>
      </div>
    </section>
  );
}
