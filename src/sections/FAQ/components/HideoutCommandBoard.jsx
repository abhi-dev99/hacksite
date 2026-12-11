import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crosshair,
  Banknote,
  Map,
  Phone,
  ArrowRight,
} from 'lucide-react';

const HOTSPOTS = [
  {
    id: 'cash',
    index: '01',
    x: '20%',
    y: '22%',
    label: 'Cash Stacks',
    code: 'PROP-01',
    category: 'loot',
    icon: Banknote,
    headline: 'Bounties, Swag & 100% Squad IP',
    summary:
      'Strapped prize pools, track awards, and zero equity strings. Everything your squad engineers stays yours.',
    cta: 'Jump to Loot & Judging FAQs',
  },
  {
    id: 'arsenal',
    index: '02',
    x: '28%',
    y: '49%',
    label: 'Tactical Arsenal',
    code: 'PROP-02',
    category: 'arsenal',
    icon: Crosshair,
    headline: 'Gear, Hardware & Dev Stack',
    summary:
      'Bring laptops, extension cords, and microcontrollers. Pretrained models & APIs allowed if disclosed.',
    cta: 'Jump to Arsenal & Tech FAQs',
  },
  {
    id: 'blueprint',
    index: '03',
    x: '55%',
    y: '62%',
    label: 'Vault Blueprints',
    code: 'PROP-03',
    category: 'raid',
    icon: Map,
    headline: '24-Hour Raid Rules & Checkpoints',
    summary:
      'Fresh commits only from kickoff. Mentoring checkpoints keep your prototype locked on target.',
    cta: 'Jump to 24h Raid Rules FAQs',
  },
  {
    id: 'phone',
    index: '04',
    x: '87%',
    y: '40%',
    label: 'The Red Phone',
    code: 'PROP-04',
    category: 'red-phone',
    icon: Phone,
    headline: 'Direct Encrypted Line to HQ',
    summary:
      'Need clarification on eligibility, team swaps, or venue logistics? Ring the Professor hotline anytime.',
    cta: 'Open HQ Red Phone',
  },
];

export default function HideoutCommandBoard({
  onSelectCategory,
  onOpenRedPhone,
}) {
  const [activeId, setActiveId] = useState('blueprint');
  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[2];
  const ActiveIcon = activeSpot.icon;

  const handleAction = () => {
    if (activeSpot.category === 'red-phone') {
      onOpenRedPhone();
      return;
    }
    onSelectCategory(activeSpot.category);
  };

  return (
    <motion.section
      id="hideout-board"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20"
    >
      {/* Editorial Section Header matching Tracks Page */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#e50914]">
            CLASSIFIED BRIEFING // 01 // COMMAND DESK
          </p>
          <h2 className="font-heist-display text-4xl sm:text-5xl text-white mt-1.5">
            INSIDE THE <span className="text-[#e50914]">HIDEOUT</span> DESK
          </h2>
        </div>
        <p className="text-sm text-[#8e8e98] max-w-md border-l border-white/15 pl-4">
          Click any marked element on the war-room desk—cash, tactical gear,
          vault blueprints, or the red rotary phone—to filter matching FAQs.
        </p>
      </div>

      {/* Architectural Two-Column Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Interactive Hideout Desk Map */}
        <div className="lg:col-span-8 heist-panel rounded-[6px] overflow-hidden flex flex-col">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060608]">
            <motion.img
              src="/images/hideout-desk.jpg"
              alt="Command desk inside the hideout with cash stacks, tactical weapons, vault blueprints, origami crane, and red telephone"
              className="w-full h-full object-cover brightness-95"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-[#070709]/30 pointer-events-none" />

            {/* Subtle Red Connection Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <motion.line
                x1="20"
                y1="22"
                x2="28"
                y2="49"
                stroke="#e50914"
                strokeWidth="0.28"
                strokeDasharray="1.5 1.5"
                animate={{ strokeDashoffset: [0, -12] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.line
                x1="28"
                y1="49"
                x2="55"
                y2="62"
                stroke="#e50914"
                strokeWidth="0.28"
                strokeDasharray="1.5 1.5"
                animate={{ strokeDashoffset: [0, -12] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.line
                x1="55"
                y1="62"
                x2="87"
                y2="40"
                stroke="#e50914"
                strokeWidth="0.28"
                strokeDasharray="1.5 1.5"
                animate={{ strokeDashoffset: [0, -12] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              />
            </svg>

            {/* Precision Tactical Pins */}
            {HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeId;
              return (
                <motion.button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  style={{ left: spot.x, top: spot.y }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  aria-label={`Inspect ${spot.label}`}
                >
                  {isSelected && (
                    <span className="absolute inset-0 -m-1.5 rounded-[4px] bg-[#e50914]/30 animate-ping" />
                  )}
                  <span
                    className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border text-[11px] font-mono uppercase tracking-wider transition-all ${
                      isSelected
                        ? 'bg-[#e50914] border-white/40 text-white shadow-lg'
                        : 'bg-[#09090b]/92 border-white/20 text-[#d4d4d8] hover:border-[#e50914] hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-[#e50914]'
                      }`}
                    />
                    <span className="hidden sm:inline">{spot.label}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Integrated Architectural Footer Strip (replaces floating badge clutter) */}
          <div className="px-4 py-2.5 bg-[#08080a] border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#71717a]">
            <span>SECTOR // COMMAND DESK</span>
            <span className="text-[#a1a1aa]">
              ACTIVE NODE: <span className="text-[#e50914]">{activeSpot.code}</span>
            </span>
          </div>
        </div>

        {/* Right: Sharp Editorial Briefing Panel matching Tracks Spec Card */}
        <div className="lg:col-span-4 heist-panel-featured rounded-[6px] p-6 sm:p-7 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpot.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e50914]">
                  {activeSpot.index} // {activeSpot.code}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
                  INTEL READY
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-[4px] bg-[#e50914]/12 border border-[#e50914]/35 flex items-center justify-center shrink-0">
                  <ActiveIcon className="w-4 h-4 text-[#e50914]" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                  {activeSpot.label}
                </p>
              </div>

              <h3 className="font-heist-display text-3xl text-white mt-3.5 leading-tight">
                {activeSpot.headline}
              </h3>
              <p className="mt-3 text-sm text-[#a1a1aa] leading-relaxed">
                {activeSpot.summary}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 pt-5 border-t border-white/[0.08]">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717a] mb-2.5">
              Select Element
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {HOTSPOTS.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`text-left px-3 py-2 rounded-[3px] font-mono text-[11px] border transition ${
                      selected
                        ? 'bg-[#141114] border-white/20 border-l-2 border-l-[#e50914] text-white'
                        : 'bg-[#070709] border-white/[0.08] text-[#8e8e98] hover:text-white hover:border-white/20'
                    }`}
                  >
                    <span className="text-[#e50914] mr-1.5">{item.index}.</span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="btn-heist-primary group mt-5 w-full inline-flex items-center justify-center gap-2 font-semibold text-sm py-3 px-4 rounded-[4px]"
            >
              <span>{activeSpot.cta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
