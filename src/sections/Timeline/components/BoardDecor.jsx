import { boardDecor } from "../data/timelineData.js";
import Prop from "./Props.jsx";

/** Paper, notes and props on the board: atmosphere only. */
export default function BoardDecor() {
  return boardDecor.map((d, i) => {
    const style = { left: d.x, top: d.y, width: d.w, height: d.h, "--tilt": `${d.tilt ?? 0}deg` };
    if (d.type === "sheet") {
      return (
        <div key={i} className={`timeline-decor timeline-sheet timeline-sheet--${d.paper}`} style={style} aria-hidden="true">
          <span className="timeline-tack" />
          {d.paper === "blueprint" && <Blueprint w={d.w} h={d.h} />}
          {d.title && <p className="timeline-sheet-title">{d.title}</p>}
          {d.lines && (
            <ul className="timeline-sheet-lines">
              {d.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
        </div>
      );
    }
    if (d.type === "strip") {
      return (
        <p key={i} className="timeline-decor timeline-strip" style={style} aria-hidden="true">
          {d.text}
        </p>
      );
    }
    if (d.type === "sticky") {
      return (
        <p key={i} className="timeline-decor timeline-sticky" style={style} aria-hidden="true">
          {d.text}
        </p>
      );
    }
    if (d.type === "prop") {
      return (
        <div key={i} className={`timeline-decor timeline-prop timeline-prop--${d.name}`} style={style} aria-hidden="true">
          <span className="timeline-tack" />
          <Prop name={d.name} />
        </div>
      );
    }
    return null;
  });
}

/** Floor plan of the target, drawn in white on blue. */
function Blueprint({ w, h }) {
  return (
    <svg className="timeline-blueprint" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <g className="timeline-bp-lines">
        <path d={`M28 28 H${w - 28} V${h - 28} H28 Z`} strokeWidth="4" />
        <path d={`M28 150 H200 V${h - 28} M200 28 V90 M300 28 V${h - 28} M300 210 H${w - 28} M${w - 170} 28 V210`} />
        <path d="M200 90 A50 50 0 0 1 250 140" strokeDasharray="5 5" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M40 ${164 + i * 20} H186`} strokeWidth="1.2" />
        ))}
        <circle cx={w - 160} cy={h - 90} r="46" strokeWidth="3" />
        <circle cx={w - 160} cy={h - 90} r="16" />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const r = (a * Math.PI) / 180;
          const cx = w - 160;
          const cy = h - 90;
          return <path key={a} d={`M${cx + Math.cos(r) * 18} ${cy + Math.sin(r) * 18} L${cx + Math.cos(r) * 42} ${cy + Math.sin(r) * 42}`} />;
        })}
      </g>
      <text x="44" y="66" className="timeline-bp-text">
        TARGET · LEVEL −2
      </text>
      <text x="44" y="90" className="timeline-bp-small">
        SCALE 1:200 · REV. CLASSIFIED
      </text>
      <text x={w - 200} y={h - 150} className="timeline-bp-text">
        VAULT
      </text>
      <ellipse cx={w - 160} cy={h - 90} rx="74" ry="62" className="timeline-bp-ring" />
    </svg>
  );
}
