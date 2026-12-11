import React from 'react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#040405] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-[6px] bg-[#0a0607] border border-[#c40c16]/60 flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 40 48"
              className="w-6 h-7"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 4 C10 4, 6 13, 7 23 C8 34, 13 44, 20 44 C27 44, 32 34, 33 23 C34 13, 30 4, 20 4 Z"
                fill="#ffffff"
                stroke="#c40c16"
                strokeWidth="1.5"
              />
              <path
                d="M11 16 Q15 13 18 16 M22 16 Q25 13 29 16"
                stroke="#090708"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <ellipse cx="14.5" cy="19.5" rx="2.4" ry="1.5" fill="#090708" />
              <ellipse cx="25.5" cy="19.5" rx="2.4" ry="1.5" fill="#090708" />
              <path
                d="M20 27 C17 27, 13 30, 10 26 M20 27 C23 27, 27 30, 30 26"
                stroke="#090708"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <div className="font-heist-display text-xl tracking-wider text-[#ffffff]">
              VIT <span className="text-[#dc1420]">×</span> CCOEW — MONEY{' '}
              <span className="text-[#dc1420]">HEIST</span> HACKATHON
            </div>
            <p className="text-xs text-[#9c968e]">
              The Hideout Briefing • 24-Hour Innovation Sprint
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#b4aea6]">
          <a href="#top" className="hover:text-white transition">
            Home
          </a>
          <a href="#clasificado-file" className="hover:text-white transition">
            Clasificado File
          </a>
          <a href="#manifesto" className="hover:text-white transition">
            Time &gt; Money
          </a>
        </div>
      </div>
    </footer>
  );
}
