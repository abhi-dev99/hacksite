import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Curved cinematic Euro banknote shapes in subdued noir shadow lighting
const NOTE_CURVES = {
  arch: {
    outline: 'M6 16 Q72 2 138 18 L134 78 Q68 62 2 76 Z',
    innerFrame: 'M12 21 Q72 8 132 23 L129 72 Q68 57 9 70 Z',
    archPath:
      'M52 62 Q68 57 84 61 M55 62 V37 Q68 25 81 37 V61 M63 34 V60 M73 34 V60',
    leftValPos: { x: 16, y: 34, rot: -8 },
    rightValPos: { x: 122, y: 65, rot: 7 },
    topValPos: { x: 118, y: 31, rot: 6 },
    foilPath: 'M113 15 L122 17 L119 73 L110 71 Z',
    watermarkCX: 30,
    watermarkCY: 44,
    lightStop: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
  },
  wave: {
    outline: 'M4 22 C44 6, 98 28, 138 10 L134 70 C94 86, 42 64, 2 80 Z',
    innerFrame: 'M10 26 C46 12, 96 32, 132 16 L129 65 C93 80, 44 59, 8 74 Z',
    archPath:
      'M50 61 C62 59, 76 63, 88 60 M54 61 V36 C54 27, 72 27, 72 36 V61 M72 61 V39 C72 31, 86 31, 86 39 V60',
    leftValPos: { x: 15, y: 38, rot: -10 },
    rightValPos: { x: 120, y: 61, rot: -6 },
    topValPos: { x: 118, y: 28, rot: -8 },
    foilPath: 'M112 16 L120 14 L117 69 L109 71 Z',
    watermarkCX: 31,
    watermarkCY: 45,
    lightStop: { x1: '100%', y1: '0%', x2: '0%', y2: '100%' },
  },
  curl: {
    outline: 'M10 8 Q74 22 136 12 L130 72 Q68 82 4 68 Z',
    innerFrame: 'M15 14 Q74 27 130 18 L125 67 Q68 76 10 63 Z',
    archPath:
      'M52 62 Q70 65 88 62 M56 62 V38 Q68 29 80 38 V63 M64 35 V62 M73 35 V62',
    leftValPos: { x: 17, y: 29, rot: 7 },
    rightValPos: { x: 118, y: 63, rot: -5 },
    topValPos: { x: 115, y: 28, rot: -4 },
    foilPath: 'M108 17 L116 16 L112 69 L104 70 Z',
    watermarkCX: 32,
    watermarkCY: 43,
    lightStop: { x1: '0%', y1: '100%', x2: '100%', y2: '0%' },
  },
};

// Softly receding background bills so foreground text & case files stay unobstructed
const FALLING_NOTES = [
  { left: '8%', dur: 28, delay: -5, scale: 0.48, denom: '50', curve: 'wave', depth: 'far', driftX: 34, rotZ: [-28, 35, 95], rotX: [22, -32, 18], redSide: 'right' },
  { left: '25%', dur: 31, delay: -16, scale: 0.44, denom: '100', curve: 'arch', depth: 'far', driftX: -30, rotZ: [32, -24, -82], rotX: [-18, 28, -22], redSide: 'left' },
  { left: '44%', dur: 29, delay: -10, scale: 0.46, denom: '50', curve: 'curl', depth: 'far', driftX: 32, rotZ: [-18, 45, 110], rotX: [24, -26, 20], redSide: 'right' },
  { left: '66%', dur: 30, delay: -21, scale: 0.46, denom: '500', curve: 'wave', depth: 'far', driftX: -34, rotZ: [22, -40, -98], rotX: [-20, 34, -18], redSide: 'right' },
  { left: '88%', dur: 27, delay: -8, scale: 0.42, denom: '50', curve: 'arch', depth: 'far', driftX: -26, rotZ: [-15, 28, 72], rotX: [16, -24, 14], redSide: 'left' },

  { left: '16%', dur: 22, delay: -3, scale: 0.62, denom: '50', curve: 'wave', depth: 'mid', driftX: 42, rotZ: [-18, 24, 68], rotX: [14, -36, 24], redSide: 'right' },
  { left: '53%', dur: 23, delay: -13, scale: 0.64, denom: '100', curve: 'curl', depth: 'mid', driftX: 38, rotZ: [-12, 32, 82], rotX: [18, -28, 22], redSide: 'right' },
  { left: '76%', dur: 24, delay: -18, scale: 0.6, denom: '50', curve: 'wave', depth: 'mid', driftX: -40, rotZ: [16, -28, -74], rotX: [-14, 34, -22], redSide: 'right' },
  { left: '92%', dur: 21, delay: -9, scale: 0.66, denom: '100', curve: 'arch', depth: 'mid', driftX: -34, rotZ: [24, 6, -22], rotX: [-14, 24, -12], redSide: 'left' },
];

function CinematicEuroBill({ denom, curve, redSide, scale, uid }) {
  const c = NOTE_CURVES[curve] || NOTE_CURVES.wave;
  const w = Math.round(144 * scale);
  const h = Math.round(88 * scale);

  const clipId = `clip-${uid}`;
  const paperId = `paper-${uid}`;
  const redCastId = `redcast-${uid}`;
  const foldShadowId = `fold-${uid}`;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 144 88"
      fill="none"
      className="select-none"
      style={{
        filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.85))',
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={c.outline} />
        </clipPath>

        <linearGradient
          id={paperId}
          x1={c.lightStop.x1}
          y1={c.lightStop.y1}
          x2={c.lightStop.x2}
          y2={c.lightStop.y2}
        >
          <stop offset="0%" stopColor="#cfc4b6" />
          <stop offset="45%" stopColor="#938578" />
          <stop offset="78%" stopColor="#524640" />
          <stop offset="100%" stopColor="#261c1a" />
        </linearGradient>

        <linearGradient
          id={redCastId}
          x1={redSide === 'right' ? '100%' : '0%'}
          y1="20%"
          x2={redSide === 'right' ? '25%' : '75%'}
          y2="80%"
        >
          <stop offset="0%" stopColor="#c40c16" stopOpacity="0.52" />
          <stop offset="38%" stopColor="#85060d" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#040405" stopOpacity="0.08" />
        </linearGradient>

        <linearGradient id={foldShadowId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.32" />
          <stop offset="30%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="58%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="85%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <path d={c.outline} fill={`url(#${paperId})`} />
        <path
          d={c.innerFrame}
          stroke="#211816"
          strokeOpacity="0.65"
          strokeWidth="0.7"
        />

        <ellipse
          cx={c.watermarkCX}
          cy={c.watermarkCY}
          rx="11"
          ry="16"
          fill="#241c1a"
          fillOpacity="0.2"
        />
        <rect
          x={c.watermarkCX - 13}
          y="22"
          width="26"
          height="46"
          fill="#e7dfd3"
          fillOpacity="0.14"
        />

        <circle
          cx="82"
          cy="47"
          r="15"
          stroke="#1e1715"
          strokeOpacity="0.42"
          strokeWidth="0.6"
          strokeDasharray="1.8 1.2"
        />
        <circle
          cx="82"
          cy="47"
          r="10"
          stroke="#1e1715"
          strokeOpacity="0.36"
          strokeWidth="0.5"
        />
        <path
          d={c.archPath}
          stroke="#181210"
          strokeOpacity="0.75"
          strokeWidth="1"
          strokeLinecap="round"
        />

        <path d={c.foilPath} fill="#d8d1c7" fillOpacity="0.28" />

        <text
          x={c.leftValPos.x}
          y={c.leftValPos.y}
          fill="#171210"
          fontSize="13.5"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          letterSpacing="-0.5"
          opacity="0.88"
          transform={`rotate(${c.leftValPos.rot}, ${c.leftValPos.x}, ${c.leftValPos.y})`}
        >
          {denom}
        </text>

        <text
          x={c.topValPos.x}
          y={c.topValPos.y}
          textAnchor="end"
          fill="#171210"
          fontSize="13"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          letterSpacing="-0.5"
          opacity="0.85"
          transform={`rotate(${c.topValPos.rot}, ${c.topValPos.x}, ${c.topValPos.y})`}
        >
          {denom}
        </text>

        <text
          x={c.rightValPos.x}
          y={c.rightValPos.y}
          textAnchor="end"
          fill="#171210"
          fontSize="9.5"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          opacity="0.8"
          transform={`rotate(${c.rightValPos.rot}, ${c.rightValPos.x}, ${c.rightValPos.y})`}
        >
          {denom}
        </text>

        <text
          x={c.leftValPos.x + 2}
          y={c.leftValPos.y + 34}
          fill="#171210"
          fontSize="5"
          fontFamily="sans-serif"
          fontWeight="800"
          letterSpacing="0.8"
          opacity="0.72"
        >
          EURO
        </text>

        <path d={c.outline} fill={`url(#${foldShadowId})`} />
        <path d={c.outline} fill={`url(#${redCastId})`} />

        <path
          d={c.outline}
          stroke="#f5ebdd"
          strokeOpacity="0.22"
          strokeWidth="0.7"
        />
      </g>
    </svg>
  );
}

export default function FloatingCashLayer() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      className="absolute inset-0 z-[8] pointer-events-none overflow-hidden"
      style={{ perspective: '1000px' }}
      aria-hidden="true"
    >
      {FALLING_NOTES.map((bill, idx) => {
        const depthFilter =
          bill.depth === 'far'
            ? 'blur-[1.6px] brightness-[0.65]'
            : 'blur-[0.8px] brightness-[0.76]';

        const peakOpacity = bill.depth === 'far' ? 0.2 : 0.3;

        return (
          <motion.div
            key={idx}
            className={`absolute top-0 will-change-transform ${depthFilter}`}
            style={{
              left: bill.left,
              transformStyle: 'preserve-3d',
            }}
            initial={{ y: '-18vh', x: 0, opacity: 0 }}
            animate={{
              y: ['-18vh', '114vh'],
              x: [0, bill.driftX, -bill.driftX * 0.45, bill.driftX * 0.55],
              rotateZ: bill.rotZ,
              rotateX: bill.rotX,
              rotateY: [-18, 32, -24],
              opacity: [0, peakOpacity, peakOpacity * 0.9, 0],
            }}
            transition={{
              duration: bill.dur,
              delay: bill.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <CinematicEuroBill
              denom={bill.denom}
              curve={bill.curve}
              redSide={bill.redSide}
              scale={bill.scale}
              uid={`cinematic-bill-${idx}`}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
