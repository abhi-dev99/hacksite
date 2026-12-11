import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Mail, MessageSquare, ArrowUpRight, ArrowRight } from 'lucide-react';

// Iconic Professor Vintage Red Rotary Desk Telephone (La Casa de Papel)
function ProfessorRedTelephone() {
  // 10 rotary finger holes arranged around classic European dial arc
  const dialHoles = [
    { label: '1', angle: -52 },
    { label: '2', angle: -28 },
    { label: '3', angle: -4 },
    { label: '4', angle: 20 },
    { label: '5', angle: 44 },
    { label: '6', angle: 68 },
    { label: '7', angle: 92 },
    { label: '8', angle: 116 },
    { label: '9', angle: 140 },
    { label: '0', angle: 164 },
  ];

  return (
    <svg
      viewBox="0 0 340 270"
      className="w-full max-w-[320px] h-auto relative z-10 select-none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Studio Cherry-Red Bakelite Gradients */}
        <linearGradient id="profBodyFront" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#ef232d" />
          <stop offset="35%" stopColor="#c90c17" />
          <stop offset="78%" stopColor="#85070e" />
          <stop offset="100%" stopColor="#460307" />
        </linearGradient>

        <linearGradient id="profBodyTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff3b44" />
          <stop offset="45%" stopColor="#d10f1a" />
          <stop offset="100%" stopColor="#7a060d" />
        </linearGradient>

        <linearGradient id="profHandset" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#ff464e" />
          <stop offset="28%" stopColor="#dc0f1a" />
          <stop offset="72%" stopColor="#990811" />
          <stop offset="100%" stopColor="#520308" />
        </linearGradient>

        <linearGradient id="profChrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#94a3b8" />
          <stop offset="80%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>

        <radialGradient id="profDialPlate" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fafaf9" />
          <stop offset="65%" stopColor="#e5e2dc" />
          <stop offset="100%" stopColor="#b8b2a6" />
        </radialGradient>

        <radialGradient id="profFloorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="profCrimsonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e50914" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e50914" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Crimson Desk Bounce & Floor Shadow */}
      <ellipse cx="168" cy="224" rx="135" ry="30" fill="url(#profCrimsonGlow)" />
      <ellipse cx="164" cy="226" rx="108" ry="18" fill="url(#profFloorShadow)" />

      {/* Coiled Red Handset Cord (Classic Spiral Loop on Left) */}
      <g strokeLinecap="round" fill="none">
        {/* Cord Entry Shadow */}
        <path
          d="M66 90 C38 112, 30 148, 44 178 C54 198, 72 204, 86 196"
          stroke="#2a0204"
          strokeWidth="12"
          opacity="0.7"
        />
        {/* Coiled Loops */}
        {[
          'M65 88 C45 96, 40 112, 54 114',
          'M54 114 C36 118, 34 134, 49 135',
          'M49 135 C31 140, 30 156, 46 156',
          'M46 156 C30 163, 33 178, 50 176',
          'M50 176 C39 188, 48 200, 64 194',
          'M64 194 C66 205, 80 206, 86 195',
        ].map((d, i) => (
          <g key={i}>
            <path d={d} stroke="#69050b" strokeWidth="6.5" />
            <path d={d} stroke="#dc141f" strokeWidth="4.2" />
            <path d={d} stroke="#ff6b72" strokeWidth="1.2" strokeOpacity="0.55" />
          </g>
        ))}
      </g>

      {/* Rear Cradle Turret & Chrome Plunger Pins */}
      <path
        d="M92 78 L236 78 L244 106 L84 106 Z"
        fill="#590409"
      />
      {/* Left & Right Chrome Plunger Pins */}
      <rect x="114" y="68" width="12" height="15" rx="2.5" fill="url(#profChrome)" />
      <rect x="202" y="68" width="12" height="15" rx="2.5" fill="url(#profChrome)" />

      {/* Sloped Trapezoidal Vintage Bakelite Housing */}
      {/* Base Rim / Footplate */}
      <path
        d="M72 206 L256 206 C261 206, 264 212, 259 216 L252 222 C248 225, 244 226, 238 226 L90 226 C84 226, 80 225, 76 222 L69 216 C64 212, 67 206, 72 206 Z"
        fill="#2c0205"
        stroke="#70070e"
        strokeWidth="0.8"
      />

      {/* Main Sculpted Housing Body */}
      <path
        d="M92 92 L236 92 C244 92, 249 98, 252 108 L266 196 C268 206, 261 214, 249 214 L79 214 C67 214, 60 206, 62 196 L76 108 C79 98, 84 92, 92 92 Z"
        fill="url(#profBodyFront)"
        stroke="#ff5c64"
        strokeOpacity="0.25"
        strokeWidth="1"
      />

      {/* Sloped Upper Dial Deck Bevel */}
      <path
        d="M92 96 L236 96 L248 188 C249 196, 243 202, 234 202 L94 202 C85 202, 79 196, 80 188 Z"
        fill="url(#profBodyTop)"
        stroke="#4f0308"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />

      {/* Glossy Studio Rim Catchlights on Housing Edges */}
      <path
        d="M78 112 L67 192"
        stroke="#ff8a90"
        strokeOpacity="0.32"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M250 112 L261 192"
        stroke="#ff6b72"
        strokeOpacity="0.18"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Iconic Circular European Rotary Dial */}
      <g transform="translate(164, 148)">
        {/* Outer Recessed Chrome & Dark Crimson Bezel */}
        <circle cx="0" cy="3" r="47" fill="#3a0206" />
        <circle cx="0" cy="0" r="46" fill="url(#profChrome)" opacity="0.9" />
        <circle cx="0" cy="0" r="43.5" fill="#18181b" />

        {/* Cream / Ivory Numbered Dial Plate */}
        <circle cx="0" cy="0" r="41" fill="url(#profDialPlate)" />

        {/* Finger Wheel Disc (Translucent Clear Acrylic Ring) */}
        <circle
          cx="0"
          cy="0"
          r="39.5"
          fill="#ffffff"
          fillOpacity="0.18"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />

        {/* 10 Rotary Finger Holes + Authentic Numbers */}
        {dialHoles.map((h) => {
          const rad = (h.angle * Math.PI) / 180;
          const rPos = 29;
          const hx = Math.cos(rad) * rPos;
          const hy = Math.sin(rad) * rPos;
          return (
            <g key={h.label}>
              {/* Recessed Hole Shadow */}
              <circle cx={hx} cy={hy + 0.8} r="5.6" fill="#09090b" opacity="0.4" />
              {/* Number Backing */}
              <circle cx={hx} cy={hy} r="5.2" fill="#f4f1ea" stroke="#9ca3af" strokeWidth="0.6" />
              <text
                x={hx}
                y={hy + 2.2}
                textAnchor="middle"
                fill="#18181b"
                fontSize="6.5"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
              >
                {h.label}
              </text>
              {/* Glossy Acrylic Rim */}
              <circle
                cx={hx}
                cy={hy}
                r="5.6"
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="0.7"
              />
            </g>
          );
        })}

        {/* Brushed Silver Center Medallion */}
        <circle cx="0" cy="0" r="17.5" fill="url(#profChrome)" />
        <circle cx="0" cy="0" r="15.5" fill="#f5f5f4" />
        <circle cx="0" cy="0" r="13.5" fill="none" stroke="#d4d4d8" strokeWidth="0.7" />
        <text
          x="0"
          y="-1.5"
          textAnchor="middle"
          fill="#18181b"
          fontSize="4.6"
          fontFamily="monospace"
          fontWeight="700"
          letterSpacing="0.8"
        >
          PROFESSOR
        </text>
        <text
          x="0"
          y="5"
          textAnchor="middle"
          fill="#e50914"
          fontSize="4.2"
          fontFamily="monospace"
          fontWeight="700"
          letterSpacing="0.6"
        >
          HQ • LINE
        </text>

        {/* Curved Chrome Finger-Stop Hook at 4 o'clock */}
        <path
          d="M36 16 C42 20, 44 26, 38 30 L26 21 C29 19, 32 18, 36 16 Z"
          fill="url(#profChrome)"
          stroke="#334155"
          strokeWidth="0.6"
        />
      </g>

      {/* Heavy Vintage Handset (Animated Ringing Tremor) */}
      <motion.g
        style={{ originX: '164px', originY: '62px' }}
        animate={{
          rotate: [0, -2.2, 2.2, -2.2, 2.2, -1.2, 0],
          y: [0, -1.8, 0, -1.8, 0, -1, 0],
        }}
        transition={{
          duration: 0.65,
          repeat: Infinity,
          repeatDelay: 2.3,
        }}
      >
        {/* Handset Drop Shadow onto Cradle */}
        <path
          d="M52 72 C68 42, 260 42, 276 72 C280 82, 272 92, 254 92 L238 92 C230 92, 224 84, 218 74 C198 66, 130 66, 110 74 C104 84, 98 92, 90 92 L74 92 C56 92, 48 82, 52 72 Z"
          fill="#1a0103"
          opacity="0.55"
          transform="translate(0, 5)"
        />

        {/* Handset Main Contoured Body */}
        <path
          d="M48 64 C66 28, 262 28, 280 64 C285 75, 276 86, 256 86 L239 86 C230 86, 224 78, 218 66 C198 58, 130 58, 110 66 C104 78, 98 86, 89 86 L72 86 C52 86, 43 75, 48 64 Z"
          fill="url(#profHandset)"
          stroke="#ff7379"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Specular Gloss Highlight Along Handset Arch */}
        <path
          d="M72 48 C115 34, 213 34, 256 48"
          stroke="#ffb3b6"
          strokeOpacity="0.5"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Ear & Mouth Acoustic Cup Shadows */}
        <ellipse cx="78" cy="79" rx="22" ry="6" fill="#2e0205" />
        <ellipse cx="250" cy="79" rx="22" ry="6" fill="#2e0205" />
      </motion.g>

      {/* Detailed Multi-Faceted Red Origami Paper Crane (Professor's Signature) */}
      <motion.g
        transform="translate(254, 184)"
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse cx="28" cy="42" rx="22" ry="4.5" fill="#000000" opacity="0.65" />
        {/* Back Wing */}
        <polygon points="24,24 8,4 32,18" fill="#8f070f" />
        {/* Body Core */}
        <polygon points="14,32 28,16 42,30 28,39" fill="#d90b16" />
        {/* Front Folded Wing */}
        <polygon points="22,26 42,6 34,30" fill="#f02631" />
        {/* Neck & Head */}
        <polygon points="36,28 50,12 48,18 55,17 44,24 38,32" fill="#b80912" />
        {/* Tail */}
        <polygon points="16,32 4,18 19,26" fill="#a80710" />
        {/* Crisp Fold Edges */}
        <polyline
          points="8,4 24,24 42,6 34,30 14,32"
          stroke="#ff858b"
          strokeOpacity="0.35"
          strokeWidth="0.6"
          fill="none"
        />
      </motion.g>
    </svg>
  );
}

export default function RedPhoneSection({ onOpenRedPhone }) {
  return (
    <motion.section
      id="red-hotline"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55 }}
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      <div className="heist-panel-featured rounded-[6px] overflow-hidden relative">
        {/* Subtle Overhead Crimson Studio Glow */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-60"
          style={{
            background:
              'radial-gradient(circle at 75% 50%, rgba(229, 9, 20, 0.14) 0%, transparent 65%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Editorial Copy & Premium Actions */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#e50914]">
              CLASSIFIED BRIEFING // 03 // DIRECT HQ HOTLINE
            </p>

            <h2 className="font-heist-display text-4xl sm:text-5xl text-white mt-2 leading-[0.98]">
              STILL NEED <span className="text-[#e50914]">INTEL?</span> PICK UP
              THE RED PHONE
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#a1a1aa] max-w-xl leading-relaxed border-l border-white/15 pl-4">
              Got a question not covered in the hideout dossiers—like special
              hardware setups, travel logistics, or squad changes? Ring The
              Professor&apos;s direct line to reach the VIT × CCOEW team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenRedPhone}
                className="btn-heist-primary group inline-flex items-center gap-2.5 font-semibold text-sm px-6 py-3 rounded-[4px]"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Pick Up Red Phone</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href="mailto:hackathon@vitccoew.org"
                className="btn-heist-secondary group inline-flex items-center gap-2 px-5 py-3 rounded-[4px] text-sm font-medium"
              >
                <Mail className="w-4 h-4 text-[#e50914]" />
                <span>hackathon@vitccoew.org</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              <button
                type="button"
                onClick={onOpenRedPhone}
                className="btn-heist-secondary inline-flex items-center gap-2 px-5 py-3 rounded-[4px] text-sm font-medium"
              >
                <MessageSquare className="w-4 h-4 text-[#e50914]" />
                <span>Squad Discord Desk</span>
              </button>
            </div>
          </div>

          {/* Right: Frameless Studio Showcase of The Professor's Red Phone */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center px-6 py-8 lg:py-10 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#060608]/80">
            <button
              type="button"
              onClick={onOpenRedPhone}
              className="group relative flex flex-col items-center justify-center w-full focus:outline-none cursor-pointer"
              aria-label="Pick up The Professor's Red Phone"
            >
              {/* Expanding Concentric Signal Waves */}
              <motion.span
                animate={{ scale: [0.85, 1.38], opacity: [0.32, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#e50914]/45 pointer-events-none"
              />
              <motion.span
                animate={{ scale: [0.85, 1.5], opacity: [0.22, 0] }}
                transition={{
                  duration: 2.4,
                  delay: 0.8,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#e50914]/30 pointer-events-none"
              />

              <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                <ProfessorRedTelephone />
              </div>

              <div className="mt-2 flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] uppercase">
                <span className="flex items-center gap-1.5 text-[#a1a1aa]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e50914] animate-pulse" />
                  LINE 04 // RINGING
                </span>
                <span className="text-white/20">|</span>
                <span className="text-white/80 group-hover:text-[#e50914] transition-colors">
                  CLICK TO ANSWER →
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
