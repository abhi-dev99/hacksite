import { boardDecor } from "../data/timelineData.js";
import Prop from "./Props.jsx";

/** Everything on the planning wall that isn't an event. All drawn in code. */
export default function BoardDecor() {
  return boardDecor.map((d, i) => {
    const style = { left: d.x, top: d.y, "--tilt": `${d.tilt ?? 0}deg` };
    const Piece = PIECES[d.type];
    return Piece ? <Piece key={i} d={d} style={style} /> : null;
  });
}

const PIECES = {
  sheet: ({ d, style }) => (
    <div
      className={`timeline-decor timeline-paper timeline-paper--${d.paper}`}
      style={{ ...style, width: d.w, height: d.h }}
      aria-hidden="true"
    >
      <span className="timeline-pushpin" />
      {d.title && (
        <div className="timeline-sheet-title">
          <span>{d.title}</span>
          <small>{d.sub}</small>
        </div>
      )}
      {d.tally && <Tally text={d.tally} />}
      {d.notes?.map((n) => (
        <span key={n.text} className="timeline-pencil" style={{ left: n.x, top: n.y, "--tilt": `${n.tilt ?? 0}deg` }}>
          {n.text}
        </span>
      ))}
    </div>
  ),
  label: ({ d, style }) => (
    <span className="timeline-decor timeline-scrap" style={style} aria-hidden="true">
      <span className="timeline-pushpin" />
      {d.text}
    </span>
  ),
  prop: ({ d, style }) => (
    <div className={`timeline-decor timeline-prop timeline-prop--${d.name}`} style={style} aria-hidden="true">
      <span className="timeline-pushpin" />
      <Prop name={d.name} />
    </div>
  ),
  sticky: ({ d, style }) => (
    <p className="timeline-decor timeline-decor-sticky" style={style}>
      {d.text}
    </p>
  ),
  rules: ({ d, style }) => (
    <div className="timeline-decor timeline-decor-rules" style={style}>
      <p className="timeline-rules-head">House rules</p>
      <ol>
        {d.lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ol>
    </div>
  ),
  blueprint: ({ d, style }) => <Blueprint d={d} style={style} />,
  map: ({ d, style }) => <CityMap d={d} style={style} />,
};

function Tally({ text }) {
  return (
    <div className="timeline-tally">
      <svg width="140" height="56" viewBox="0 0 150 60">
        {[0, 1].map((g) => (
          <g key={g} transform={`translate(${g * 70} 0)`}>
            {[0, 1, 2, 3].map((n) => (
              <path key={n} d={`M${8 + n * 12} 8 L${6 + n * 12} 52`} />
            ))}
            <path d="M0 40 L56 16" />
          </g>
        ))}
      </svg>
      <span>{text}</span>
    </div>
  );
}

function Tape({ at }) {
  return <span className={`timeline-tape-corner timeline-tape-${at}`} aria-hidden="true" />;
}

/** Floor plan of the target building with the vault circled. */
function Blueprint({ d, style }) {
  const { w, h } = d;
  return (
    <div className="timeline-decor timeline-decor-blueprint" style={{ ...style, width: w, height: h }} aria-hidden="true">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <g className="timeline-bp-lines">
          {/* outer walls + rooms */}
          <path d={`M24 24 H${w - 24} V${h - 24} H24 Z`} strokeWidth="4" />
          <path d={`M24 110 H170 V${h - 24} M170 24 V70 M260 24 V${h - 24} M260 140 H${w - 24} M${w - 150} 24 V140`} />
          {/* doors (gaps drawn as arcs) */}
          <path d="M170 70 A40 40 0 0 1 210 110" strokeDasharray="4 4" />
          <path d={`M${w - 150} 100 A40 40 0 0 0 ${w - 110} 140`} strokeDasharray="4 4" />
          {/* stairs */}
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M36 ${124 + i * 13} H156`} strokeWidth="1.2" />
          ))}
          {/* vault */}
          <circle cx={w / 2} cy={h / 2 + 10} r="44" strokeWidth="3" />
          <circle cx={w / 2} cy={h / 2 + 10} r="16" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180;
            const cx = w / 2;
            const cy = h / 2 + 10;
            return <path key={a} d={`M${cx + Math.cos(r) * 18} ${cy + Math.sin(r) * 18} L${cx + Math.cos(r) * 40} ${cy + Math.sin(r) * 40}`} />;
          })}
        </g>
        <text x="40" y="60" className="timeline-bp-text" textLength="300">
          TARGET: MINT · LEVEL −2
        </text>
        <text x="40" y="84" className="timeline-bp-small">
          SCALE 1:200 · REV. TBA
        </text>
        <text x={w - 136} y={h - 40} className="timeline-bp-small">
          SERVER ROOM
        </text>
        <text x={w / 2 - 34} y={h / 2 - 44} className="timeline-bp-text">
          VAULT
        </text>
        <ellipse cx={w / 2} cy={h / 2 + 10} rx="70" ry="60" className="timeline-bp-ring" />
        <path d={`M${w - 60} 60 l18 -18 m-18 0 l18 18`} className="timeline-bp-x" />
      </svg>
      <Tape at="tl" />
      <Tape at="br" />
    </div>
  );
}

/** Small city map with the getaway route. */
function CityMap({ d, style }) {
  const { w, h } = d;
  return (
    <div className="timeline-decor timeline-decor-map" style={{ ...style, width: w, height: h }} aria-hidden="true">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <rect width={w} height={h} fill="#ece4cf" />
        <path d={`M-10 ${h * 0.62} C ${w * 0.3} ${h * 0.5}, ${w * 0.6} ${h * 0.8}, ${w + 10} ${h * 0.66}`} className="timeline-map-river" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${20 + i * 46} L${w} ${30 + i * 44}`} className="timeline-map-road" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={`v${i}`} d={`M${18 + i * 48} 0 L${8 + i * 50} ${h}`} className="timeline-map-road" />
        ))}
        <path d={`M30 40 L${w * 0.45} 0`} className="timeline-map-avenue" />
        <rect x={w * 0.55} y={h * 0.18} width="48" height="38" className="timeline-map-park" />
        <path d={`M44 ${h - 40} L70 ${h - 120} L150 ${h - 150} L170 ${h * 0.3} L${w - 50} 70`} className="timeline-map-route" />
        <path d={`M${w - 62} 58 l24 24 m-24 0 l24 -24`} className="timeline-map-x" />
        <circle cx="44" cy={h - 40} r="7" className="timeline-map-start" />
        <text x="58" y={h - 34} className="timeline-map-text">
          HQ
        </text>
        <text x="12" y="20" className="timeline-map-text">
          SECTOR 7 · NOT TO SCALE
        </text>
      </svg>
      <Tape at="tl" />
      <Tape at="tr" />
    </div>
  );
}
