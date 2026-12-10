/**
 * Heist props pinned to the planning wall. Original designs drawn in SVG:
 * no artwork, logos or masks copied from any show.
 * Each prop has its own size; a push pin is added by BoardDecor.
 */

const RED = "#c8102e";

/** Original theatre mask: plain white face, red slash. Hangs on its elastic. */
function Mask() {
  return (
    <svg width="190" height="250" viewBox="0 0 190 250">
      <defs>
        <radialGradient id="tlPMaskFace" cx="45%" cy="38%" r="65%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#ece8e1" />
          <stop offset="1" stopColor="#b9b2a7" />
        </radialGradient>
        <linearGradient id="tlPMaskSlash" x1="0" x2="1">
          <stop offset="0" stopColor="#8e0a1f" />
          <stop offset=".5" stopColor={RED} />
          <stop offset="1" stopColor="#8e0a1f" />
        </linearGradient>
      </defs>
      {/* elastic band up to the pin */}
      <path d="M22 96 Q40 30 95 12 Q150 30 168 96" fill="none" stroke="#1b1919" strokeWidth="3" />
      <ellipse cx="98" cy="146" rx="74" ry="98" fill="rgba(0,0,0,.25)" />
      <path
        d="M95 44 C142 44 170 78 170 124 C170 178 140 226 95 238 C50 226 20 178 20 124 C20 78 48 44 95 44 Z"
        fill="url(#tlPMaskFace)"
      />
      {/* brow + cheek shading */}
      <path d="M38 104 Q62 86 84 100 M106 100 Q128 86 152 104" stroke="#cfc8bd" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M40 150 Q60 176 74 168 M150 150 Q130 176 116 168" stroke="#ddd6cb" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* eyes */}
      <path d="M44 118 Q62 102 82 118 Q62 128 44 118 Z" fill="#141213" />
      <path d="M108 118 Q128 102 146 118 Q128 128 108 118 Z" fill="#141213" />
      {/* nose ridge */}
      <path d="M95 112 L90 160 Q95 166 100 160" stroke="#c9c1b5" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* calm closed mouth */}
      <path d="M74 194 Q95 202 116 194" stroke="#9c9489" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* red slash painted across */}
      <path d="M32 70 L162 168 L154 180 L24 82 Z" fill="url(#tlPMaskSlash)" opacity=".92" />
      <circle cx="22" cy="96" r="4" fill="#8f877b" />
      <circle cx="168" cy="96" r="4" fill="#8f877b" />
    </svg>
  );
}

/** Generic red work coverall on a wire hanger. */
function Jumpsuit() {
  return (
    <svg width="190" height="340" viewBox="0 0 190 340">
      <defs>
        <linearGradient id="tlPSuit" x1="0" x2="1">
          <stop offset="0" stopColor="#8a0b1d" />
          <stop offset=".35" stopColor="#c8102e" />
          <stop offset=".65" stopColor="#b80e2a" />
          <stop offset="1" stopColor="#7c0919" />
        </linearGradient>
      </defs>
      {/* hanger */}
      <path d="M95 6 Q108 6 106 18 Q104 26 95 30 L18 66 H172 L95 30" fill="none" stroke="#8d9096" strokeWidth="4" strokeLinejoin="round" />
      {/* body */}
      <path
        d="M60 54 L95 66 L130 54 L172 74 L186 176 L162 182 L152 104 L148 182 L150 330 L104 330 L97 196 L88 330 L42 330 L44 182 L38 104 L28 182 L4 176 L18 74 Z"
        fill="url(#tlPSuit)"
      />
      {/* collar */}
      <path d="M60 54 L95 66 L130 54 L120 80 L95 72 L70 80 Z" fill="#9e0c22" />
      {/* zip */}
      <line x1="95" y1="72" x2="97" y2="196" stroke="#2a2a2d" strokeWidth="2.5" strokeDasharray="3 2" />
      <rect x="92" y="96" width="8" height="12" rx="2" fill="#c4c7cc" />
      {/* pockets, belt, folds */}
      <rect x="54" y="98" width="28" height="24" rx="2" fill="none" stroke="#7a0919" strokeWidth="2" />
      <rect x="110" y="98" width="28" height="24" rx="2" fill="none" stroke="#7a0919" strokeWidth="2" />
      <rect x="44" y="176" width="104" height="10" fill="#9e0c22" />
      <path d="M62 200 Q66 260 60 320 M130 200 Q124 260 132 320 M30 110 Q36 140 34 170 M160 110 Q154 140 158 170" stroke="#7a0919" strokeWidth="2" fill="none" opacity=".7" />
      {/* blank name patch */}
      <rect x="110" y="128" width="30" height="12" fill="#e9e3d6" />
      <line x1="114" y1="134" x2="134" y2="134" stroke="#6b645a" strokeWidth="1.2" />
    </svg>
  );
}

/** One banded stack of notes (used by Cash). */
function Note({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      {[6, 4, 2].map((o) => (
        <rect key={o} x={o} y={o} width="190" height="92" rx="2" fill="#b7c2a5" stroke="#8a9779" strokeWidth=".6" />
      ))}
      <rect width="190" height="92" rx="2" fill="#d6dcc4" stroke="#8a9779" />
      <rect x="6" y="6" width="178" height="80" fill="none" stroke="#7f8f6c" strokeWidth="1.2" />
      {/* guilloche-ish rings */}
      {[10, 16, 22, 28].map((rr) => (
        <circle key={rr} cx="140" cy="46" r={rr} fill="none" stroke="#9aa88a" strokeWidth=".8" />
      ))}
      <circle cx="140" cy="46" r="8" fill="#9aa88a" />
      <text x="16" y="30" fontSize="20" fontWeight="700" fill="#5d6b4b" fontFamily="Georgia, serif">
        100
      </text>
      <text x="16" y="76" fontSize="8.5" letterSpacing="1.5" fill="#5d6b4b" fontFamily="monospace">
        BANK OF BUGS
      </text>
      {/* paper band */}
      <rect x="78" y="-2" width="30" height="96" fill="#efe9d8" stroke="#bdb39c" strokeWidth=".6" />
      <text x="93" y="50" fontSize="8" textAnchor="middle" fill={RED} fontFamily="monospace" transform="rotate(-90 93 47)">
        10.000
      </text>
    </g>
  )
}

/** Banded stacks of made-up banknotes. */
function Cash() {
  return (
    <svg width="330" height="200" viewBox="0 0 330 200">
      <Note x="10" y="14" r="-4" />
      <Note x="130" y="88" r="5" />
    </svg>
  );
}

/** Round reading glasses hanging by the bridge. */
function Glasses() {
  return (
    <svg width="170" height="80" viewBox="0 0 170 80">
      <defs>
        <linearGradient id="tlPLens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
          <stop offset=".4" stopColor="#ffffff" stopOpacity=".05" />
          <stop offset="1" stopColor="#9fb4c8" stopOpacity=".25" />
        </linearGradient>
      </defs>
      <circle cx="47" cy="44" r="30" fill="rgba(0,0,0,.18)" transform="translate(4 6)" />
      <circle cx="123" cy="44" r="30" fill="rgba(0,0,0,.18)" transform="translate(4 6)" />
      <circle cx="47" cy="44" r="30" fill="url(#tlPLens)" stroke="#2a2522" strokeWidth="4" />
      <circle cx="123" cy="44" r="30" fill="url(#tlPLens)" stroke="#2a2522" strokeWidth="4" />
      <path d="M77 40 Q85 30 93 40" fill="none" stroke="#2a2522" strokeWidth="4" />
      <path d="M17 40 L2 30 M153 40 L168 30" stroke="#2a2522" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Red paper origami crane. */
function Crane() {
  return (
    <svg width="150" height="120" viewBox="0 0 150 120">
      <path d="M10 80 L60 70 L75 112 Z" fill="rgba(0,0,0,.2)" transform="translate(4 5)" />
      <path d="M75 30 L60 70 L75 112 Z" fill="#a80d26" />
      <path d="M75 30 L90 70 L75 112 Z" fill="#7d0a1c" />
      <path d="M60 70 L4 22 L48 76 Z" fill="#c8102e" />
      <path d="M90 70 L146 10 L134 16 L102 74 Z" fill="#d63048" />
      <path d="M134 16 L146 10 L140 30 Z" fill="#8e0b20" />
      <path d="M60 70 L20 104 L75 90 Z" fill="#e14a5e" />
      <path d="M90 70 L130 104 L75 90 Z" fill="#b40f29" />
      <path d="M4 22 L12 20 L10 30 Z" fill="#8e0b20" />
    </svg>
  );
}

/** Walkie-talkie hanging from its strap. */
function Radio() {
  return (
    <svg width="90" height="220" viewBox="0 0 90 220">
      <defs>
        <linearGradient id="tlPRadio" x1="0" x2="1">
          <stop offset="0" stopColor="#1a1a1c" />
          <stop offset=".45" stopColor="#36363b" />
          <stop offset="1" stopColor="#141416" />
        </linearGradient>
      </defs>
      <path d="M45 6 L30 70 M45 6 L60 70" stroke="#2b2b2e" strokeWidth="3" fill="none" />
      <rect x="58" y="20" width="9" height="64" rx="4" fill="#202023" />
      <rect x="14" y="70" width="62" height="142" rx="12" fill="url(#tlPRadio)" />
      <rect x="22" y="82" width="46" height="24" rx="3" fill="#5f7d4f" />
      <text x="45" y="99" fontSize="11" textAnchor="middle" fontFamily="monospace" fill="#203018">
        CH 07
      </text>
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x="24" y={118 + i * 9} width="42" height="4" rx="2" fill="#0c0c0d" />
      ))}
      <circle cx="30" cy="180" r="6" fill={RED} />
      <circle cx="45" cy="180" r="6" fill="#4a4a50" />
      <circle cx="60" cy="180" r="6" fill="#4a4a50" />
      <rect x="10" y="110" width="5" height="34" rx="2" fill="#4a4a50" />
    </svg>
  );
}

/** Key ring with a paper tag. */
function Keys() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160">
      <circle cx="54" cy="44" r="26" fill="none" stroke="#a9adb3" strokeWidth="4" />
      <path d="M36 64 L22 128 L30 130 L32 120 L38 121 L36 112 L42 113 L48 70 Z" fill="#c9a227" stroke="#8a6c12" strokeWidth="1.5" />
      <circle cx="40" cy="66" r="9" fill="#c9a227" stroke="#8a6c12" strokeWidth="1.5" />
      <path d="M66 66 L90 124 L98 122 L94 112 L100 110 L96 102 L102 100 L78 62 Z" fill="#c4c7cc" stroke="#7d8187" strokeWidth="1.5" />
      <circle cx="72" cy="64" r="10" fill="#c4c7cc" stroke="#7d8187" strokeWidth="1.5" />
      {/* tag */}
      <path d="M78 30 L132 40" stroke="#6b5b3e" strokeWidth="1.5" />
      <path d="M112 30 L138 34 L134 74 L104 70 Z" fill="#efe6cf" stroke="#b9ab88" />
      <circle cx="118" cy="38" r="3" fill="none" stroke="#b9ab88" />
      <text x="106" y="58" fontSize="10" fontFamily="'Special Elite', monospace" fill="#2b241a" transform="rotate(8 118 56)">
        B-2
      </text>
    </svg>
  );
}

const PROPS = { mask: Mask, jumpsuit: Jumpsuit, cash: Cash, glasses: Glasses, crane: Crane, radio: Radio, keys: Keys };

/** <Prop name="mask" /> → the matching drawing (null for an unknown name) */
export default function Prop({ name }) {
  const Drawing = PROPS[name];
  return Drawing ? <Drawing /> : null;
}
