// The podcast set: a fixed back wall, and in front of it the plant, desk (logo, ON AIR sign, show name) and mics.
import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { INK } from './Character';
import { C, DESK_TOP, H, W, fontFamily } from './theme';

/** The back wall stays put while the set slides; everything in front of it moves together. */
export function BackWall() {
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }} />
      <div style={{ position: 'absolute', left: -160, top: 460, width: 520, height: 520, borderRadius: '50%', background: C.mintCard, opacity: 0.9 }} />
      <div style={{ position: 'absolute', right: -140, top: 580, width: 460, height: 460, borderRadius: '50%', background: C.peach, opacity: 0.8 }} />
    </>
  );
}

/** The plant behind Jay's shoulder (part of the moving set). */
export function Plant() {
  return (
    <svg style={{ position: 'absolute', left: 890, top: DESK_TOP - 360 }} width={180} height={380} viewBox="0 0 180 380">
      {[[-38, 40], [-14, 10], [12, 0], [36, 30], [-30, 90], [32, 100]].map(([dx, dy], i) => (
        <ellipse key={i} cx={90 + dx} cy={150 + dy} rx={24} ry={60} transform={`rotate(${dx} ${90 + dx} ${150 + dy})`} fill={C.mint} stroke={INK} strokeWidth={6} />
      ))}
      <path d="M40,250 L140,250 L128,370 L52,370 Z" fill={C.salmon} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A desk mic aimed at the speaker: a pole rises from the desk, the mic body points straight at the mouth,
 * and the pop filter sits between them, side-on to the speaker.
 */
function Mic({ base, mouth }: { base: [number, number]; mouth: [number, number] }) {
  const [rx, ry] = base;
  const dx = mouth[0] - rx, dy = mouth[1] - ry;
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const BODY = 70;
  const ex = rx + ux * BODY, ey = ry + uy * BODY;
  const px = rx + ux * (BODY + 32), py = ry + uy * (BODY + 32);
  const angle = (Math.atan2(uy, ux) * 180) / Math.PI;
  const pole = `M${rx},${DESK_TOP + 6} L${rx},${ry}`;
  return (
    <g>
      <rect x={rx - 34} y={DESK_TOP - 10} width={68} height={16} rx={8} fill="#4B4E63" stroke={INK} strokeWidth={5} />
      <path d={pole} stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <path d={pole} stroke="#9AA0B5" strokeWidth={8} strokeLinecap="round" />
      <line x1={rx} y1={ry} x2={ex} y2={ey} stroke={INK} strokeWidth={54} strokeLinecap="round" />
      <line x1={rx} y1={ry} x2={ex} y2={ey} stroke="#4B4E63" strokeWidth={42} strokeLinecap="round" />
      <line x1={rx + ux * 40} y1={ry + uy * 40} x2={ex} y2={ey} stroke="#7C8099" strokeWidth={30} strokeLinecap="round" />
      <g transform={`translate(${px} ${py}) rotate(${angle})`}>
        <ellipse rx={15} ry={42} fill="rgba(201,204,218,0.75)" stroke={INK} strokeWidth={6} />
        <path d="M0,-30 L0,30 M-6,-20 L6,-20 M-6,0 L6,0 M-6,20 L6,20" stroke="rgba(42,42,53,0.3)" strokeWidth={3} />
      </g>
    </g>
  );
}

// Mouth positions of June and Jay on screen (see the Actor placement in Reel.tsx: scale 1.2, desk at 450 in the rig box).
const JUNE_MOUTH: [number, number] = [300, DESK_TOP - 540 + 240 * 1.2];
const JAY_MOUTH: [number, number] = [780, DESK_TOP - 540 + 244 * 1.2];

export function Desk() {
  const f = useCurrentFrame();
  const glow = 0.75 + Math.sin(f / 9) * 0.25;
  return (
    <>
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={W} height={H}>
        <Mic base={[420, DESK_TOP - 115]} mouth={JUNE_MOUTH} />
        <Mic base={[660, DESK_TOP - 115]} mouth={JAY_MOUTH} />
      </svg>
      <div style={{ position: 'absolute', left: 20, right: 20, top: DESK_TOP, height: 34, borderRadius: 18, background: '#FFFFFF', border: `6px solid ${INK}` }} />
      <div
        style={{
          position: 'absolute', left: 50, right: 50, top: DESK_TOP + 34, height: 240, background: C.teal, border: `6px solid ${INK}`,
          borderTop: 'none', borderRadius: '0 0 28px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          {/* the full Kuhedu "Learn" logo on a white tile (teal on the teal desk would vanish); padding kept tight so it reads */}
          <div style={{ width: 216, height: 200, borderRadius: 46, overflow: 'hidden', border: `6px solid ${INK}`, background: C.white, flexShrink: 0, boxShadow: '0 8px 0 rgba(42,42,53,0.25)' }}>
            <Img src={staticFile('brand/learn-logo.png')} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 6.5, boxSizing: 'border-box' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
            <div
              style={{
                padding: '8px 24px', borderRadius: 14, background: C.wrong, border: `5px solid ${INK}`, color: C.white,
                fontFamily, fontWeight: 900, fontSize: 32, letterSpacing: 4, display: 'flex', alignItems: 'center', gap: 12,
                boxShadow: `0 0 ${36 * glow}px rgba(217,105,79,${0.8 * glow})`,
              }}
            >
              <span style={{ width: 16, height: 16, borderRadius: 8, background: C.white, opacity: 0.55 + 0.45 * glow }} />
              ON AIR
            </div>
            <div style={{ fontFamily, fontWeight: 900, fontSize: 72, lineHeight: 1, color: C.white, letterSpacing: 1 }}>
              Slip <span style={{ color: C.peach }}>Happens</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: DESK_TOP + 274, height: H, background: C.bg2 }} />
    </>
  );
}
