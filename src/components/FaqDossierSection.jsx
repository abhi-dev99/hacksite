import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search, X, ChevronsUpDown } from 'lucide-react';
import { FAQ_DOSSIERS, HIDEOUT_CATEGORIES } from '../data/faqData';

export default function FaqDossierSection({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}) {
  const [openIds, setOpenIds] = useState(['FILE-01', 'FILE-02']);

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

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allVisibleOpen =
    filteredFaqs.length > 0 &&
    filteredFaqs.every((faq) => openIds.includes(faq.id));

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredFaqs.map((faq) => faq.id));
    }
  };

  const getCategoryCount = (catId) => {
    if (catId === 'all') return FAQ_DOSSIERS.length;
    return FAQ_DOSSIERS.filter((f) => f.category === catId).length;
  };

  return (
    <motion.section
      id="faq-dossiers"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55 }}
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 border-t border-white/[0.08]"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#e50914]">
            EXPEDIENTE CONFIDENCIAL // 02 // ARCHIVE
          </p>
          <h2 className="font-heist-display text-4xl sm:text-5xl lg:text-6xl text-white mt-1.5">
            DECLASSIFIED <span className="heist-red-box">DOSSIERS</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#8e8e98] max-w-2xl">
            Every protocol required for the 24-hour hackathon. Select a section
            or search specific keywords below.
          </p>
        </div>

        {/* Search + Expand/Collapse Control */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter dossiers..."
              className="w-full pl-10 pr-9 py-2.5 rounded-[3px] bg-[#09090b] border border-white/14 text-sm text-white placeholder:text-[#63636e] focus:outline-none focus:border-[#e50914] transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8e8e98] hover:text-white p-1"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="btn-heist-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[3px] text-xs font-mono uppercase tracking-wider shrink-0"
          >
            <ChevronsUpDown className="w-3.5 h-3.5 text-[#e50914]" />
            <span>{allVisibleOpen ? 'Collapse All' : 'Expand All'}</span>
          </button>
        </div>
      </div>

      {/* Architectural Segmented Category Strip */}
      <div className="mb-8 rounded-[4px] border border-white/[0.1] bg-[#08080a] overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {HIDEOUT_CATEGORIES.map((cat, idx) => {
            const isActive = activeCategory === cat.id;
            const num = String(idx).padStart(2, '0');
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`relative group text-left px-4 py-3.5 transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#121013] text-white'
                    : 'bg-transparent text-[#8e8e98] hover:bg-white/[0.025] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFaqCategoryBar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#e50914]"
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-mono text-[10px] tracking-[0.16em] ${
                      isActive ? 'text-[#e50914]' : 'text-[#63636e] group-hover:text-[#a1a1aa]'
                    }`}
                  >
                    {num} // {cat.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-white/80' : 'text-[#52525b]'
                    }`}
                  >
                    [{getCategoryCount(cat.id)}]
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] font-semibold tracking-wide truncate">
                  {cat.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural Dossier Ledger */}
      {filteredFaqs.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="heist-panel-featured rounded-[4px] p-10 text-center"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e50914]">
            ZERO MATCHING RECORDS
          </p>
          <h3 className="font-heist-display text-3xl text-white mt-2">
            NO FILE FOUND FOR &ldquo;{searchQuery}&rdquo;
          </h3>
          <p className="text-sm text-[#8e8e98] mt-2 max-w-md mx-auto">
            Try clearing your search query or switching to All Dossiers.
          </p>
          <div className="mt-6 flex items-center justify-center">
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('all');
              }}
              className="btn-heist-secondary px-5 py-2.5 rounded-[3px] text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="rounded-[4px] border border-white/[0.1] bg-[#08080a] overflow-hidden divide-y divide-white/[0.07]">
          <AnimatePresence initial={false}>
            {filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <motion.div
                  key={faq.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`relative transition-colors duration-200 ${
                    isOpen ? 'bg-[#0e0d10]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-opacity duration-200 ${
                      isOpen ? 'bg-[#e50914] opacity-100' : 'opacity-0'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 sm:px-7 py-5 flex items-start sm:items-center justify-between gap-4 group"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline w-full min-w-0">
                      <div className="md:col-span-3 flex items-center gap-2.5 shrink-0">
                        <span
                          className={`font-mono text-[11px] font-semibold tracking-wider transition-colors ${
                            isOpen ? 'text-[#e50914]' : 'text-[#71717a] group-hover:text-[#a1a1aa]'
                          }`}
                        >
                          {faq.id}
                        </span>
                        <span className="text-white/15 font-mono text-[10px]">/</span>
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#71717a] truncate">
                          {faq.tag}
                        </span>
                      </div>

                      <h3
                        className={`md:col-span-9 text-[15px] sm:text-[17px] font-medium leading-snug transition-colors ${
                          isOpen
                            ? 'text-white'
                            : 'text-[#d4d4d8] group-hover:text-white'
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-[3px] flex items-center justify-center border shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#dc0a14] border-[#dc0a14] text-white'
                          : 'bg-transparent border-white/15 text-[#8e8e98] group-hover:border-white/40 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-0 md:grid md:grid-cols-12 md:gap-4">
                          <div className="hidden md:block md:col-span-3 pt-1">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52525b]">
                              CLASIFICADO
                            </span>
                          </div>
                          <div className="md:col-span-9 border-l border-[#e50914]/60 pl-4 py-0.5">
                            <p className="text-sm sm:text-[15px] text-[#a1a1aa] leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </motion.section>
  );
}
