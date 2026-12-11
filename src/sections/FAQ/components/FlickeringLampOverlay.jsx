import React from 'react';

/**
 * Steady, edge-free warm tungsten pendant lamp glow with subtle crimson rim.
 */
export default function FlickeringLampOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-[5] mix-blend-screen"
      aria-hidden="true"
    >
      {/* 1. Incandescent Bulb Filament Core inside the Lampshade */}
      <div className="absolute left-[83.4%] top-[17.2%] -translate-x-1/2 -translate-y-1/2 w-[135px] h-[92px]">
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,248,224,0.92) 0%, rgba(255,194,98,0.5) 42%, transparent 76%)',
            filter: 'blur(9px)',
          }}
        />
      </div>

      {/* 2. Shade Spill & Immediate Warm Halo */}
      <div className="absolute left-[83.4%] top-[19.5%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[285px]">
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(255,224,156,0.34) 0%, rgba(255,164,62,0.16) 42%, rgba(196,12,22,0.10) 66%, transparent 80%)',
            filter: 'blur(24px)',
          }}
        />
      </div>

      {/* 3. Pendant Room Illumination with Crisp Money Heist Crimson Edge Falloff */}
      <div className="absolute left-[83.4%] top-[28%] -translate-x-1/2 -translate-y-1/2 w-[1380px] h-[1020px]">
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at 50% 26%, rgba(255,196,108,0.22) 0%, rgba(240,136,44,0.12) 34%, rgba(196,12,22,0.12) 56%, rgba(145,8,16,0.05) 72%, transparent 85%)',
            filter: 'blur(48px)',
          }}
        />
      </div>

      {/* 4. Outer Atmospheric Crimson-Warm Falloff (edge-free) */}
      <div className="absolute left-[83.4%] top-[32%] -translate-x-1/2 -translate-y-1/2 w-[1780px] h-[1240px]">
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at 50% 34%, rgba(255,168,78,0.08) 0%, rgba(196,12,22,0.09) 44%, rgba(130,6,14,0.04) 66%, transparent 80%)',
            filter: 'blur(64px)',
          }}
        />
      </div>

      {/* 5. Warm & Crimson Desk Bounce under the Pendant Lamp */}
      <div className="absolute left-[76%] bottom-[-2%] -translate-x-1/2 w-[1080px] h-[290px]">
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,168,72,0.2) 0%, rgba(196,12,22,0.14) 48%, transparent 76%)',
            filter: 'blur(38px)',
          }}
        />
      </div>
    </div>
  );
}
