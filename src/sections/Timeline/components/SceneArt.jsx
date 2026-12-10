/**
 * Original hand-made SVG "photos", one per event icon.
 * All drawn from basic shapes, no outside images, so they're free to use.
 * Each scene is 236 × 160. Grain and vignette are added in CSS (.timeline-art).
 */

const INK = "#0e0d0d";
const MID = "#3b3637";
const PAPER = "#d8cfc0";
const RED = "#c8102e";
const GOLD = "#c9a227";

function Crew() {
  const people = [30, 74, 118, 162, 206];
  return (
    <>
      <rect width="236" height="160" fill="#262223" />
      <rect width="236" height="70" fill="url(#tlLampTop)" />
      {/* height chart, like a line-up photo */}
      {[30, 50, 70, 90, 110, 130, 150].map((y) => (
        <g key={y}>
          <line x1="0" x2="236" y1={y} y2={y} stroke="#4a4445" strokeWidth="1" />
          <text x="4" y={y - 3} fontSize="7" fill="#6d6567" fontFamily="monospace">
            {(200 - y) / 10}
          </text>
        </g>
      ))}
      {people.map((cx, i) => {
        const h = [6, 0, -4, 2, 8][i];
        const fill = i === 2 ? RED : INK;
        return (
          <g key={cx} fill={fill}>
            {/* hood */}
            <path d={`M${cx - 15} ${70 + h} Q${cx} ${40 + h} ${cx + 15} ${70 + h} L${cx + 13} ${84 + h} L${cx - 13} ${84 + h} Z`} />
            <path d={`M${cx - 26} 160 Q${cx - 25} ${96 + h} ${cx} ${90 + h} Q${cx + 25} ${96 + h} ${cx + 26} 160 Z`} />
            <ellipse cx={cx} cy={74 + h} rx="8" ry="9" fill={i === 2 ? "#5e0614" : "#000"} />
            <rect x={cx - 9} y={124} width="18" height="9" fill={PAPER} opacity=".85" />
            <text x={cx} y={131} fontSize="6.5" textAnchor="middle" fill={INK} fontFamily="monospace">
              0{i + 1}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Briefing() {
  return (
    <>
      <rect width="236" height="160" fill="#2b2220" />
      {/* wood grain */}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M0 ${i * 19 + 6} Q118 ${i * 19 + 14} 236 ${i * 19 + 4}`} stroke="#3a2e2a" strokeWidth="2" fill="none" />
      ))}
      <circle cx="120" cy="70" r="110" fill="url(#tlLamp)" />
      {/* blueprint sheet */}
      <g transform="rotate(-8 100 78)">
        <rect x="40" y="30" width="120" height="86" fill="#1d4a7a" />
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={40 + i * 12} x2={40 + i * 12} y1="30" y2="116" stroke="#3d6fa3" strokeWidth=".6" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="40" x2="160" y1={30 + i * 12} y2={30 + i * 12} stroke="#3d6fa3" strokeWidth=".6" />
        ))}
        <path d="M52 42 H112 V70 H148 V106 H52 Z M52 70 H90 M90 70 V106 M112 42 V58" stroke="#e8f0f8" strokeWidth="1.6" fill="none" />
        <circle cx="128" cy="88" r="9" stroke={RED} strokeWidth="2" fill="none" />
      </g>
      {/* briefcase */}
      <rect x="150" y="92" width="70" height="46" rx="4" fill={INK} />
      <rect x="176" y="86" width="18" height="8" rx="3" fill="none" stroke={INK} strokeWidth="3" />
      <rect x="150" y="108" width="70" height="3" fill={MID} />
      <rect x="160" y="105" width="6" height="8" fill={GOLD} />
      <rect x="204" y="105" width="6" height="8" fill={GOLD} />
      {/* coffee */}
      <circle cx="30" cy="132" r="14" fill="#efe7da" />
      <circle cx="30" cy="132" r="10" fill="#3a2418" />
      {/* pen */}
      <rect x="168" y="40" width="50" height="4" rx="2" fill={RED} transform="rotate(30 168 40)" />
    </>
  );
}

function Access() {
  const rows = [70, 110, 46, 132, 88, 60, 120, 96, 40];
  return (
    <>
      <rect width="236" height="160" fill="#0f1112" />
      <rect x="22" y="12" width="192" height="112" rx="6" fill="#1a1d1f" />
      <rect x="30" y="20" width="176" height="96" fill="#07120c" />
      <rect x="30" y="20" width="176" height="96" fill="url(#tlScreenGlow)" />
      {rows.map((w, i) => (
        <rect key={i} x={38 + (i % 3) * 6} y={28 + i * 9} width={w} height="3" fill="#3ddc84" opacity={0.35 + (i % 4) * 0.12} />
      ))}
      <rect x="60" y="56" width="116" height="26" fill="#07120c" stroke={RED} strokeWidth="2" />
      <text x="118" y="73" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill={RED}>
        ACCESS GRANTED
      </text>
      {/* scanlines */}
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1="30" x2="206" y1={20 + i * 4} y2={20 + i * 4} stroke="#000" strokeWidth=".8" opacity=".35" />
      ))}
      {/* keyboard */}
      <path d="M10 160 L36 132 H200 L226 160 Z" fill="#1c1f21" />
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 12 }, (_, c) => (
          <rect key={`${r}-${c}`} x={42 + c * 13.5 - r * 4} y={137 + r * 7} width="10" height="4.5" rx="1" fill="#2d3134" />
        )),
      )}
    </>
  );
}

function Trace() {
  const nodes = [
    [30, 30], [80, 40], [130, 24], [190, 44], [50, 90], [110, 80], [170, 100], [210, 130], [70, 136], [140, 140],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [1, 5], [0, 4], [4, 5], [5, 6], [3, 6], [6, 7], [4, 8], [8, 9], [5, 9], [9, 7]];
  return (
    <>
      <rect width="236" height="160" fill="#14232e" />
      {edges.map(([a, b]) => (
        <path
          key={`${a}-${b}`}
          d={`M${nodes[a][0]} ${nodes[a][1]} H${nodes[b][0]} V${nodes[b][1]}`}
          stroke="#4f86a8"
          strokeWidth="1.5"
          fill="none"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill={i === 5 ? RED : "#9cc3d9"} />
      ))}
      {/* magnifier */}
      <circle cx="110" cy="80" r="34" fill="rgba(255,255,255,.07)" stroke={PAPER} strokeWidth="6" />
      <line x1="134" y1="104" x2="168" y2="140" stroke={PAPER} strokeWidth="11" strokeLinecap="round" />
      <line x1="134" y1="104" x2="168" y2="140" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M100 70 L120 90 M120 70 L100 90" stroke={RED} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

function Agent() {
  return (
    <>
      <rect width="236" height="160" fill="#18161a" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={i * 22} x2={i * 22 - 40} y1="0" y2="160" stroke="#262329" strokeWidth="6" />
      ))}
      <line x1="118" y1="18" x2="118" y2="34" stroke={PAPER} strokeWidth="4" />
      <circle cx="118" cy="15" r="6" fill={RED} />
      <rect x="66" y="34" width="104" height="84" rx="18" fill="#cfc7bb" />
      <rect x="78" y="50" width="80" height="40" rx="10" fill={INK} />
      <circle cx="98" cy="70" r="9" fill={RED} />
      <circle cx="138" cy="70" r="9" fill={RED} />
      <circle cx="98" cy="70" r="16" fill={RED} opacity=".18" />
      <circle cx="138" cy="70" r="16" fill={RED} opacity=".18" />
      <rect x="96" y="100" width="44" height="6" rx="3" fill={MID} />
      <rect x="56" y="64" width="10" height="24" rx="3" fill="#a69e92" />
      <rect x="170" y="64" width="10" height="24" rx="3" fill="#a69e92" />
      <path d="M80 118 H156 L170 160 H66 Z" fill="#8e877c" />
      {/* scan beam */}
      <rect x="0" y="66" width="236" height="8" fill={RED} opacity=".22" />
      <line x1="0" x2="236" y1="70" y2="70" stroke={RED} strokeWidth="1" opacity=".7" />
    </>
  );
}

function Checkpoint() {
  return (
    <>
      <rect width="236" height="160" fill="#2a2829" />
      <path d="M0 0 H140 L120 160 H0 Z" fill="#323031" />
      {/* view cone */}
      <path d="M150 62 L20 150 L110 160 Z" fill="#fff" opacity=".06" />
      {/* mount */}
      <rect x="188" y="16" width="30" height="10" fill={INK} />
      <rect x="198" y="24" width="8" height="26" fill={INK} />
      {/* camera body */}
      <g transform="rotate(24 170 60)">
        <rect x="118" y="46" width="86" height="30" rx="5" fill="#d8d2c8" />
        <rect x="108" y="50" width="16" height="22" rx="3" fill="#a59f96" />
        <circle cx="114" cy="61" r="7" fill={INK} />
        <circle cx="114" cy="61" r="3" fill="#3a5a7a" />
        <rect x="118" y="42" width="90" height="6" fill="#bdb6ab" />
        <circle cx="194" cy="60" r="3" fill={RED} />
      </g>
      <text x="12" y="20" fontSize="8" fontFamily="monospace" fill={PAPER} opacity=".7">
        CAM 06 · REC
      </text>
      <circle cx="78" cy="17" r="3" fill={RED} />
      <text x="12" y="150" fontSize="8" fontFamily="monospace" fill={PAPER} opacity=".6">
        ??:??:??
      </text>
    </>
  );
}

function Vault() {
  const bolts = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <>
      <rect width="236" height="160" fill="#1c1b1d" />
      <circle cx="118" cy="80" r="74" fill="#2c2a2d" />
      <circle cx="118" cy="80" r="62" fill="#8d8a86" />
      <circle cx="118" cy="80" r="56" fill="#6e6b68" />
      <circle cx="118" cy="80" r="56" fill="url(#tlMetal)" />
      {bolts.map((a) => (
        <circle key={a} cx={118 + Math.cos(a) * 66} cy={80 + Math.sin(a) * 66} r="3.5" fill="#bdb9b3" />
      ))}
      {[0, 60, 120].map((r) => (
        <rect key={r} x="114" y="38" width="8" height="84" rx="4" fill="#cfcac3" transform={`rotate(${r + 15} 118 80)`} />
      ))}
      <circle cx="118" cy="80" r="14" fill="#cfcac3" stroke="#57534f" strokeWidth="3" />
      <circle cx="118" cy="80" r="4" fill={RED} />
      <rect x="0" y="150" width="236" height="10" fill={RED} opacity=".7" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={i * 22 - 4} y="150" width="10" height="10" fill={INK} transform={`skewX(-30)`} />
      ))}
    </>
  );
}

function Escape() {
  const bars = [
    [52, 120], [96, 120], [140, 120], [184, 120],
    [74, 98], [118, 98], [162, 98],
    [96, 76], [140, 76],
  ];
  return (
    <>
      <rect width="236" height="160" fill="#1f1a17" />
      <circle cx="118" cy="70" r="100" fill="url(#tlGoldGlow)" />
      {bars.map(([cx, y]) => (
        <g key={`${cx}-${y}`}>
          <path d={`M${cx - 20} ${y + 22} L${cx - 15} ${y} H${cx + 15} L${cx + 20} ${y + 22} Z`} fill={GOLD} />
          <path d={`M${cx - 15} ${y} H${cx + 15} L${cx + 12} ${y + 6} H${cx - 12} Z`} fill="#f1d36a" />
          <path d={`M${cx - 20} ${y + 22} L${cx - 15} ${y}`} stroke="#7d6413" strokeWidth="1" />
        </g>
      ))}
      {/* trophy on top */}
      <path d="M104 34 H132 V44 Q132 64 118 66 Q104 64 104 44 Z" fill="#e2c34f" />
      <path d="M104 40 Q94 40 96 48 Q98 54 106 54 M132 40 Q142 40 140 48 Q138 54 130 54" stroke="#e2c34f" strokeWidth="3" fill="none" />
      <rect x="114" y="66" width="8" height="6" fill="#b8972c" />
      <rect x="106" y="72" width="24" height="5" fill="#b8972c" />
      <text x="118" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill={RED} fontFamily="serif">
        1
      </text>
      <path d="M0 146 H236 V160 H0 Z" fill={INK} />
    </>
  );
}

const SCENES = {
  users: Crew,
  briefcase: Briefing,
  terminal: Access,
  scan: Trace,
  bot: Agent,
  shield: Checkpoint,
  lock: Vault,
  trophy: Escape,
};

/** Shared gradients, defined once in the page (see Timeline.jsx). */
export function SceneDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="tlLamp">
          <stop offset="0" stopColor="#fff3d6" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tlLampTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9c4" stopOpacity=".18" />
          <stop offset="1" stopColor="#ffe9c4" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tlScreenGlow">
          <stop offset="0" stopColor="#3ddc84" stopOpacity=".18" />
          <stop offset="1" stopColor="#3ddc84" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tlMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <radialGradient id="tlGoldGlow">
          <stop offset="0" stopColor={GOLD} stopOpacity=".35" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** <SceneArt icon="bot" /> → the matching illustration */
export default function SceneArt({ icon, className = "" }) {
  const Scene = SCENES[icon] ?? Access;
  return (
    <svg className={`timeline-art ${className}`} viewBox="0 0 236 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Scene />
    </svg>
  );
}
