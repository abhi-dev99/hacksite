import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#top', active: false },
  { label: 'Timeline', href: '#clasificado-file', active: false },
  { label: 'Themes / Tracks', href: '#clasificado-file', active: false },
  { label: 'Rulebook', href: '#clasificado-file', active: false },
  { label: 'FAQs', href: '#clasificado-file', active: true },
  { label: 'About Us', href: '#manifesto', active: false },
  { label: 'Sponsors', href: '#manifesto', active: false },
];

export default function Navbar({ onOpenRegister }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#040405]/88 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left Brand */}
        <a href="#top" className="flex items-center gap-4 shrink-0 group">
          <div className="font-heist-display text-xl sm:text-2xl tracking-wider text-[#ffffff] flex items-center gap-1.5">
            <span>VIT</span>
            <span className="text-[#dc1420] font-sans font-bold text-base sm:text-lg">
              ×
            </span>
            <span>CCOEW</span>
          </div>
          <span className="hidden sm:inline-block h-6 w-[1px] bg-white/30" />
        </a>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative py-2 transition-colors duration-200 ${
                item.active
                  ? 'text-[#ffffff] font-semibold'
                  : 'text-[#b4aea6] hover:text-[#ffffff]'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#c40c16] shadow-[0_0_12px_#dc1420]" />
              )}
            </a>
          ))}
        </nav>

        {/* Right Reference-Styled Register Button + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenRegister}
            className="btn-heist-primary group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4 text-white stroke-[2.1] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden btn-heist-secondary p-2"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#060506]/98 backdrop-blur-xl border-b border-white/12 px-6 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between py-2.5 text-sm border-b border-white/[0.07] last:border-none ${
                item.active ? 'text-[#ffffff] font-semibold' : 'text-[#a39d96]'
              }`}
            >
              <span>{item.label}</span>
              {item.active && (
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-[4px] bg-[#b80a14]/25 text-[#ff3844] border border-[#c40c16]/60">
                  Active
                </span>
              )}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRegister?.();
              }}
              className="btn-heist-primary group w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm"
            >
              <span>Register Now</span>
              <ArrowRight className="w-4 h-4 text-white stroke-[2.1] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
