import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp } from 'lucide-react';

export default function TimeGreaterThanMoney({ onOpenBookFromFooter }) {
  return (
    <section
      id="manifesto"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-32 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Sharp Deep Money Heist Crimson Atmospheric Backdrop */}
      <motion.div
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-72 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 50% 50%, rgba(196, 12, 22, 0.18) 0%, transparent 72%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.42em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.28em' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-[11px] uppercase text-[#a8a29c] mb-5"
        >
          VIT × CCOEW • 24 HOURS TO BUILD
        </motion.p>

        <h2 className="font-heist-display text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.96] text-[#ffffff] tracking-tight">
          <span>TIME IS GREATER THAN </span>
          <motion.span
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              type: 'spring',
              stiffness: 220,
              damping: 20,
              delay: 0.15,
            }}
            className="heist-red-box mt-2 sm:mt-0"
          >
            MONEY
          </motion.span>
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 w-24 h-[1px] bg-[#c40c16]"
        />

        <p className="mt-6 text-sm sm:text-base text-[#b4aea6] max-w-md leading-relaxed">
          Twenty-four hours on the clock. Bring your sharpest minds and make
          every minute count.
        </p>

        {/* Reference-Styled Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenBookFromFooter}
            className="btn-heist-primary group inline-flex items-center gap-2 px-6 py-3"
          >
            <span>Open Case File</span>
            <ArrowRight className="w-4 h-4 text-white stroke-[2.1] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <a
            href="#top"
            className="btn-heist-secondary group inline-flex items-center gap-2 px-6 py-3"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-white/90 stroke-[2] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
