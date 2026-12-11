import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  ArrowRight,
  X,
} from 'lucide-react';
import { FAQ_DOSSIERS, HIDEOUT_CATEGORIES } from '../data/faqData';

const CASES_PER_PAGE = 4;

const POLAROID_IMAGES = [
  '/images/hideout-scene-study.jpg?v=3',
  '/images/hideout-desk.jpg',
  '/images/hideout-hero.jpg',
  '/images/clasificado-file.jpg',
];

// Silky-smooth directional page-turn variants for navigating pages & chapters
const pageTurnVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 28 : -28,
    rotateY: direction >= 0 ? 6 : -6,
    opacity: 0,
    scale: 0.992,
    transformOrigin: direction >= 0 ? 'left center' : 'right center',
  }),
  center: {
    x: 0,
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transformOrigin: 'center center',
    transition: {
      x: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
      rotateY: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
      opacity: { duration: 0.28, ease: 'easeOut' },
      scale: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -24 : 24,
    rotateY: direction >= 0 ? -6 : 6,
    opacity: 0,
    scale: 0.992,
    transformOrigin: direction >= 0 ? 'left center' : 'right center',
    transition: {
      x: { duration: 0.22, ease: [0.4, 0, 1, 1] },
      rotateY: { duration: 0.24, ease: [0.4, 0, 1, 1] },
      opacity: { duration: 0.2, ease: 'easeIn' },
      scale: { duration: 0.22 },
    },
  }),
};

function MetalPaperclip({ className = '' }) {
  return (
    <svg
      viewBox="0 0 28 58"
      className={`text-[#7c756c] drop-shadow-[1px_2px_2px_rgba(0,0,0,0.45)] pointer-events-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 15 V42 C9 49, 21 49, 21 42 V10 C21 3, 7 3, 7 10 V39 C7 44, 15 44, 15 39 V16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9.6 15 V42 C9.6 48.2, 20.4 48.2, 20.4 42 V10"
        stroke="#e6dfd4"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DistressedBarcode() {
  const bars = [
    2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2,
  ];
  return (
    <div className="flex flex-col items-end opacity-70 select-none" aria-hidden="true">
      <div className="flex items-stretch gap-[2px] h-7 px-2 py-1 border border-white/10 bg-black/30">
        {bars.map((w, i) => (
          <span
            key={i}
            className="bg-[#cfc6b6]/75"
            style={{ width: `${w}px` }}
          />
        ))}
      </div>
      <span className="font-mono text-[8px] tracking-[0.28em] text-[#78716a] mt-0.5">
        7 8140 22
      </span>
    </div>
  );
}

function QuoteFooter() {
  return (
    <div className="mt-8 pt-5 border-t border-white/[0.08]">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#b59a67]/85 leading-relaxed">
        &ldquo;THE TRUTH
        <br />
        IS IN THE DETAILS.&rdquo;
      </p>
    </div>
  );
}

function DaliWaxSeal() {
  return (
    <div
      className="relative w-16 h-16 sm:w-20 sm:h-20 select-none pointer-events-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]">
        <defs>
          <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#dc1420" />
            <stop offset="55%" stopColor="#9e0810" />
            <stop offset="100%" stopColor="#520307" />
          </radialGradient>
        </defs>
        <path
          d="M50 6 C66 4, 82 13, 90 28 C98 43, 95 62, 85 77 C74 91, 56 96, 39 92 C21 88, 9 74, 7 55 C5 36, 15 17, 32 10 C38 7, 44 6, 50 6 Z"
          fill="url(#waxGrad)"
          stroke="#3b0407"
          strokeWidth="1.5"
        />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#56080c" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="27" fill="none" stroke="#df444b" strokeOpacity="0.35" strokeWidth="1" />
        <path
          d="M50 27 C39 27, 35 36, 36 47 C37 58, 42 69, 50 69 C58 69, 63 58, 64 47 C65 36, 61 27, 50 27 Z"
          fill="#690a0f"
          stroke="#d13038"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M41 42 Q44 39 47 42 M53 42 Q56 39 59 42"
          stroke="#3b0407"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="44" cy="45.5" rx="2.5" ry="1.5" fill="#3b0407" />
        <ellipse cx="56" cy="45.5" rx="2.5" ry="1.5" fill="#3b0407" />
        <path
          d="M50 53 C46 53, 41 56, 37 50 M50 53 C54 53, 59 56, 63 50"
          stroke="#3b0407"
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

export default function ClasificadoDossierStage({
  caseFileOpen,
  onSetCaseFileOpen,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onOpenRegister,
}) {
  const [isOpeningSequence, setIsOpeningSequence] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [turnDirection, setTurnDirection] = useState(1);
  const [openCaseIds, setOpenCaseIds] = useState(['FILE-01']);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_DOSSIERS.filter((item) => {
      const catMatch =
        activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredFaqs.length / CASES_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages - 1);
  const visibleCases = filteredFaqs.slice(
    safePage * CASES_PER_PAGE,
    safePage * CASES_PER_PAGE + CASES_PER_PAGE
  );

  const handleOpenCaseFile = () => {
    if (isOpeningSequence || caseFileOpen) return;
    setIsOpeningSequence(true);
    setTimeout(() => {
      onSetCaseFileOpen(true);
      setIsOpeningSequence(false);
    }, 520);
  };

  const handleCloseCaseFile = () => {
    onSetCaseFileOpen(false);
  };

  const handleSelectCategory = (catId) => {
    const prevIdx = HIDEOUT_CATEGORIES.findIndex((c) => c.id === activeCategory);
    const nextIdx = HIDEOUT_CATEGORIES.findIndex((c) => c.id === catId);
    setTurnDirection(nextIdx >= prevIdx ? 1 : -1);
    setCurrentPage(0);
    onCategoryChange(catId);
  };

  const handleTurnPage = (delta) => {
    const next = safePage + delta;
    if (next < 0 || next >= totalPages) return;
    setTurnDirection(delta);
    setCurrentPage(next);
  };

  const toggleCaseFile = (id) => {
    setOpenCaseIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getCategoryCount = (catId) => {
    if (catId === 'all') return FAQ_DOSSIERS.length;
    return FAQ_DOSSIERS.filter((f) => f.category === catId).length;
  };

  const activeCategoryObj =
    HIDEOUT_CATEGORIES.find((c) => c.id === activeCategory) ||
    HIDEOUT_CATEGORIES[0];

  return (
    <section
      id="clasificado-file"
      className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 overflow-hidden"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#dc1420]">
            EXPEDIENTE CONFIDENCIAL // 01
          </p>
          <h2 className="font-heist-display text-4xl sm:text-5xl text-[#ffffff] mt-1">
            {caseFileOpen ? (
              <>
                CASE <span className="heist-red-box">FILES</span>
              </>
            ) : (
              <>
                THE <span className="text-[#dc1420]">UNSOLVED</span> CASE FILE
              </>
            )}
          </h2>
        </div>

        <p className="text-sm text-[#b8b1a9] max-w-md border-l-2 border-[#c40c16] pl-4">
          {caseFileOpen
            ? 'Click any case strip to inspect its evidence, or turn through the next pages of the dossier.'
            : 'Click the UNSOLVED cold case folder on the desk to flip open its pages and reveal all hackathon answers.'}
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!caseFileOpen ? (
          /* ================= PHASE 1: CLOSED "UNSOLVED" CASE FILE COVER ================= */
          <motion.div
            key="unsolved-cover"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.985,
              transition: { duration: 0.24, ease: [0.4, 0, 0.2, 1] },
            }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: '1800px' }}
            className="max-w-5xl mx-auto will-change-transform"
          >
            <div
              onClick={handleOpenCaseFile}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenCaseFile();
                }
              }}
              aria-label="Click to open the UNSOLVED Case File and reveal the FAQ pages"
              className="group relative w-full overflow-hidden rounded-[6px] border border-white/15 bg-[#080606] shadow-[0_28px_70px_rgba(0,0,0,0.92)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c40c16]"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/unsolved-case-cover.jpg"
                  alt="Cold Case File stamped UNSOLVED on a wooden desk with magnifying glass and paperclips"
                  className="w-full h-full object-cover object-center contrast-[1.18] saturate-[1.18] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Warm Desk Lamp Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse at 52% 46%, transparent 38%, rgba(5,4,4,0.68) 88%, #050506 100%)',
                  }}
                />

                {/* Pulsing Indicator on the UNSOLVED Stamp */}
                {!isOpeningSequence && (
                  <div className="absolute left-[53%] top-[53%] -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center">
                    <motion.span
                      animate={{ scale: [1, 2.3], opacity: [0.65, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="block w-8 h-8 rounded-full border-2 border-[#d91420]"
                    />
                  </div>
                )}

                {/* Smooth 3D Cover Flip & Multi-Page Turn Opening Sequence */}
                <AnimatePresence>
                  {isOpeningSequence && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="absolute inset-0 z-30 flex items-center justify-center bg-black/55 backdrop-blur-[3px]"
                      style={{ perspective: '1600px' }}
                    >
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-[78%] max-w-xl aspect-[4/3]"
                      >
                        {/* Base opened manila sheet */}
                        <div className="absolute inset-0 rounded-[3px] manila-folder-surface" />

                        {/* Flipping inner parchment pages */}
                        {[0, 1, 2].map((sheetIdx) => (
                          <motion.div
                            key={sheetIdx}
                            initial={{ rotateY: 0, opacity: 1 }}
                            animate={{ rotateY: -162, opacity: [1, 0.95, 0.2] }}
                            transition={{
                              duration: 0.44,
                              delay: 0.08 + sheetIdx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ transformOrigin: 'left center' }}
                            className="absolute inset-0 rounded-[3px] casefile-paper-strip border-l-2 border-[#7c6240] will-change-transform"
                          />
                        ))}

                        {/* Top UNSOLVED Cover swinging open */}
                        <motion.div
                          initial={{ rotateY: 0 }}
                          animate={{ rotateY: -170 }}
                          transition={{
                            duration: 0.48,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute inset-0 rounded-[3px] manila-folder-surface flex flex-col items-center justify-center border border-[#5e462a] will-change-transform"
                        >
                          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2a1f14] mb-2">
                            COLD CASE FILE // VIT × CCOEW
                          </p>
                          <span className="rubber-stamp-red text-3xl sm:text-4xl px-6 py-2 -rotate-6">
                            UNSOLVED
                          </span>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Case-File Action Strip */}
              <div className="px-5 sm:px-7 py-4 bg-[#080607] border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="heist-hazard-stripes" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6dfd5]">
                    COLD CASE FILE • STATUS:{' '}
                    <span className="text-[#dc1420] font-bold">UNSOLVED</span>
                  </span>
                </div>

                <span className="btn-heist-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">
                  <span>Open Case File</span>
                  <ArrowRight className="w-4 h-4 text-white stroke-[2.1] transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================= PHASE 2: OPENED CASE FILE SPREAD (IMAGE 2) WITH SMOOTH TRANSITIONS ================= */
          <motion.div
            key="opened-case-spread"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: 10,
              scale: 0.985,
              transition: { duration: 0.24, ease: [0.4, 0, 0.2, 1] },
            }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: '2000px' }}
            className="relative will-change-transform"
          >
            {/* Subtle Top-Right Peeking "TOP SECRET" Dossier Corner */}
            <div
              className="hidden lg:flex items-center justify-center absolute -top-4 right-12 w-56 h-24 rotate-[10deg] bg-[#241f1a]/90 border border-[#6e5c47]/40 shadow-2xl pointer-events-none select-none z-0"
              aria-hidden="true"
            >
              <span className="rubber-stamp-red text-sm px-3 py-1 -rotate-3 opacity-60">
                TOP SECRET
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-4 items-stretch">
              {/* LEFT COLUMN: DARK OBSIDIAN INDEX PANEL */}
              <aside className="lg:col-span-4 casefile-index-panel rounded-[4px] p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
                    <div className="bg-[#d8c5a8] text-[#1c140c] px-3 py-1.5 rounded-[4px] border border-[#b59a67]">
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] leading-tight">
                        CONFIDENTIAL
                      </p>
                      <div className="flex items-center gap-2 mt-0.5 font-mono text-[9px] font-bold opacity-85">
                        <span>B4</span>
                        <span>CASE FILES</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <DistressedBarcode />
                      <button
                        type="button"
                        onClick={handleCloseCaseFile}
                        className="btn-heist-secondary px-3.5 py-1.5 text-xs"
                      >
                        Seal Folder ×
                      </button>
                    </div>
                  </div>

                  {/* FILTER ARCHIVE */}
                  <div className="mt-5">
                    <label
                      htmlFor="archive-search"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8279] mb-2"
                    >
                      Filter Archive
                    </label>
                    <div className="flex items-stretch rounded-[6px] overflow-hidden border border-white/12 bg-[#070606] focus-within:border-[#b59a67] transition">
                      <div className="relative flex-1 flex items-center">
                        <Search className="w-3.5 h-3.5 text-[#756d65] absolute left-3 pointer-events-none" />
                        <input
                          id="archive-search"
                          type="text"
                          value={searchQuery}
                          onChange={(e) => {
                            setTurnDirection(1);
                            setCurrentPage(0);
                            onSearchChange(e.target.value);
                          }}
                          placeholder="Search within files..."
                          className="w-full pl-9 pr-7 py-2.5 bg-transparent text-xs text-[#efe8dc] placeholder:text-[#5c554e] focus:outline-none"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => {
                              setCurrentPage(0);
                              onSearchChange('');
                            }}
                            className="absolute right-1.5 text-[#8f877e] hover:text-white p-1 rounded-[6px]"
                            aria-label="Clear archive search"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setCurrentPage(0)}
                        className="px-3.5 bg-[#b80a14] hover:bg-[#cf0e19] text-white flex items-center justify-center transition border-l border-white/20"
                        aria-label="Run archive filter"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* DOSSIER CHAPTERS */}
                  <div className="mt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8279] mb-3">
                      Dossier Chapters
                    </p>

                    <div className="space-y-1">
                      {HIDEOUT_CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleSelectCategory(cat.id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-[6px] text-left transition-all ${
                              isActive
                                ? 'casefile-chapter-tab-active'
                                : 'text-[#a89e92] hover:text-[#efe5d5] hover:bg-[#b59a67]/12 border border-transparent hover:border-[#b59a67]/35'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  isActive
                                    ? 'bg-[#c40c16]'
                                    : 'border border-[#8a7f72]'
                                }`}
                              />
                              <span
                                className={`text-xs sm:text-[13px] truncate ${
                                  isActive ? 'font-bold text-[#17100a]' : 'font-normal'
                                }`}
                              >
                                {cat.label}
                              </span>
                            </div>
                            <span
                              className={`font-mono text-[11px] ${
                                isActive
                                  ? 'text-[#3a2a19] font-bold'
                                  : 'text-[#746b60]'
                              }`}
                            >
                              {getCategoryCount(cat.id)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <QuoteFooter />
              </aside>

              {/* RIGHT COLUMN: STEPPED MANILA FOLDER WITH 3D PAGE-TURN ANIMATIONS */}
              <div
                className="lg:col-span-8 relative pt-7"
                style={{ perspective: '1600px' }}
              >
                <div className="inline-flex items-center gap-3 manila-folder-tab rounded-t-[4px] px-4 py-1.5 ml-1 relative z-10">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#2a1f14]">
                    {activeCategoryObj.code} // SECTION ACTIVE
                  </span>
                  <span className="heist-hazard-stripes" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>

                <MetalPaperclip className="w-7 h-14 absolute top-4 right-4 z-30 rotate-[12deg]" />

                <AnimatePresence mode="wait" custom={turnDirection}>
                  <motion.div
                    key={`${activeCategory}-${safePage}-${searchQuery}`}
                    custom={turnDirection}
                    variants={pageTurnVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="manila-folder-surface rounded-b-[4px] rounded-tr-[4px] p-5 sm:p-7 lg:p-8 relative text-[#1c150f] min-h-[540px] flex flex-col justify-between will-change-transform"
                  >
                    {/* Realistic Stacked Page Edges on Right */}
                    <div
                      className="hidden sm:block absolute top-2 bottom-2 right-0 w-1.5 pointer-events-none"
                      style={{
                        background:
                          'repeating-linear-gradient(90deg, rgba(94,70,42,0.28) 0px, rgba(94,70,42,0.28) 1px, transparent 1px, transparent 2px)',
                      }}
                    />

                    <div>
                      {/* Folder Header */}
                      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#6e5437]/35">
                        <div>
                          <h3 className="font-heist-display text-4xl sm:text-5xl text-[#1b140e] tracking-wide leading-none">
                            {activeCategoryObj.label}
                          </h3>
                        </div>

                        <div className="pr-4 sm:pr-8 pt-1">
                          <span className="rubber-stamp-red inline-block text-xs sm:text-sm px-3 py-1 -rotate-6">
                            CLASSIFIED
                          </span>
                        </div>
                      </div>

                      {/* FAQ Strips */}
                      {visibleCases.length === 0 ? (
                        <div className="py-16 text-center">
                          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8e141b] font-bold">
                            NO MATCHING CASE FILES
                          </p>
                          <p className="text-sm text-[#3d2e1e] mt-2">
                            No dossier matches &ldquo;{searchQuery}&rdquo;.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              onSearchChange('');
                              handleSelectCategory('all');
                            }}
                            className="btn-heist-primary mt-4 px-5 py-2.5 text-sm"
                          >
                            Reset Archive Filter
                          </button>
                        </div>
                      ) : (
                        <div className="mt-5 space-y-3.5">
                          {visibleCases.map((faq, idx) => {
                            const isOpen = openCaseIds.includes(faq.id);
                            const polaroidSrc =
                              POLAROID_IMAGES[idx % POLAROID_IMAGES.length];

                            return (
                              <motion.div
                                key={faq.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.28,
                                  delay: idx * 0.03,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className={`rounded-[2px] relative ${
                                  isOpen
                                    ? 'casefile-paper-strip-open'
                                    : 'casefile-paper-strip'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleCaseFile(faq.id)}
                                  aria-expanded={isOpen}
                                  className="w-full text-left px-4 sm:px-5 py-3.5 flex items-start justify-between gap-4 group focus:outline-none"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] mb-1">
                                      <span className="text-[#b80a14] font-bold">
                                        {faq.id}
                                      </span>
                                      <span className="text-[#695642] font-medium">
                                        {faq.tag}
                                      </span>
                                    </div>
                                    <h4 className="text-[15px] sm:text-[17px] font-bold text-[#120c08] leading-snug group-hover:text-[#b80a14] transition-colors">
                                      {faq.question}
                                    </h4>
                                  </div>

                                  <span className="btn-casefile-toggle w-7 h-7 flex items-center justify-center shrink-0 mt-1">
                                    {isOpen ? (
                                      <Minus className="w-3.5 h-3.5 stroke-[2.6]" />
                                    ) : (
                                      <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
                                    )}
                                  </span>
                                </button>

                                <AnimatePresence initial={false}>
                                  {isOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{
                                        height: {
                                          duration: 0.36,
                                          ease: [0.16, 1, 0.3, 1],
                                        },
                                        opacity: { duration: 0.26, ease: 'easeOut' },
                                      }}
                                      className="overflow-hidden will-change-[height,opacity]"
                                    >
                                      <motion.div
                                        initial={{ y: -4 }}
                                        animate={{ y: 0 }}
                                        exit={{ y: -4 }}
                                        transition={{
                                          duration: 0.3,
                                          ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="px-4 sm:px-5 pb-5 pt-1 border-t border-dashed border-[#7a6042]/35"
                                      >
                                        <div className="mt-3 flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                                          <div className="relative shrink-0 -rotate-2 bg-[#f8f3ea] p-1.5 pb-4 border border-[#7c664c]/45 shadow-[0_8px_16px_rgba(24,15,6,0.34)] w-32 sm:w-36">
                                            <MetalPaperclip className="w-5 h-10 absolute -top-4 left-2 rotate-[-8deg] z-20" />
                                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#120e0c]">
                                              <img
                                                src={polaroidSrc}
                                                alt="Money Heist hideout evidence"
                                                className="w-full h-full object-cover contrast-[1.16] saturate-[1.14]"
                                              />
                                            </div>
                                            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#5e4c3a] mt-1.5 text-center">
                                              EVIDENCE // {faq.id}
                                            </p>
                                          </div>

                                          <div className="flex-1 min-w-0">
                                            <p className="font-mono text-[13px] sm:text-[13.5px] leading-relaxed text-[#261c13]">
                                              {faq.answer}
                                            </p>

                                            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#7a6042]/25">
                                              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#755f47]">
                                                {faq.clearance}
                                              </span>

                                              {faq.actionLabel && (
                                                <button
                                                  type="button"
                                                  onClick={onOpenRegister}
                                                  className="btn-heist-primary group inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                                                >
                                                  <span>{faq.actionLabel}</span>
                                                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                                                </button>
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      </motion.div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </motion.div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Folder Bottom Bar + 3D Page-Turning Controls (Contact the Team removed) */}
                    <div className="mt-6 pt-4 border-t border-[#b59a67]/55 flex flex-wrap items-center justify-between gap-4 pr-14 sm:pr-20">
                      <div className="flex items-center gap-3">
                        <span className="heist-hazard-stripes" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#3a2b1a] font-bold">
                          EXPEDIENTE {activeCategoryObj.code} // PAGE {safePage + 1} OF {totalPages}
                        </span>
                      </div>

                      {totalPages > 1 && (
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleTurnPage(-1)}
                            disabled={safePage === 0}
                            className="btn-heist-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>Prev</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleTurnPage(1)}
                            disabled={safePage >= totalPages - 1}
                            className="btn-heist-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <span>Next Page</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom-Right Red Dalí Wax Seal */}
                <div className="absolute -bottom-5 -right-2 sm:-bottom-6 sm:-right-4 z-30">
                  <DaliWaxSeal />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
