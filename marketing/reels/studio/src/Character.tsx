// June and Jay, drawn in the lesson-art style: flat colours, thick dark outlines, dot eyes, rosy cheeks.
// Both share one rig (rig.ts) and are drawn facing right in a 400×560 box; the caller mirrors Jay.
import React from 'react';
import type { Arm, Expr, Eyes, Hand, Rig } from './rig';

export const INK = '#2A2A35';
const SW = 6;

type Look = {
  skin: string;
  sleeve: string;
  torso: string;
  blush: string;
};
const JUNE: Look = { skin: '#D69B74', sleeve: '#B9A6F3', torso: '#B9A6F3', blush: '#F09AA0' };
const JAY: Look = { skin: '#B77A52', sleeve: '#8EDDC4', torso: '#8EDDC4', blush: '#E58C88' };

const SHOULDER = { far: [95, 330], near: [305, 330] } as const;
const UPPER = 100;
const FORE = 100;
const rad = (d: number) => (d * Math.PI) / 180;
const dir = (side: 'near' | 'far', a: number) => [side === 'near' ? Math.sin(rad(a)) : -Math.sin(rad(a)), Math.cos(rad(a))];

function armPoints(side: 'near' | 'far', arm: Arm) {
  const [sx, sy] = SHOULDER[side];
  const [d1x, d1y] = dir(side, arm.a1);
  const ex = sx + d1x * UPPER, ey = sy + d1y * UPPER;
  const [d2x, d2y] = dir(side, arm.a2);
  return { sx, sy, ex, ey, hx: ex + d2x * FORE, hy: ey + d2y * FORE, d2x, d2y };
}

function ArmShape({ side, arm, sleeve }: { side: 'near' | 'far'; arm: Arm; sleeve: string }) {
  const p = armPoints(side, arm);
  const d = `M${p.sx},${p.sy} L${p.ex},${p.ey} L${p.hx},${p.hy}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={sleeve} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

const Capsule = ({ x1, y1, x2, y2, w, fill }: { x1: number; y1: number; x2: number; y2: number; w: number; fill: string }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={w + 10} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={fill} strokeWidth={w} strokeLinecap="round" />
  </g>
);

/** June's mug, centred at (cx, cy): white with a lavender band, handle on the right, a wisp of steam. */
function Mug({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx - 27}, ${cy - 32})`}>
      <path d="M50,16 C74,16 74,46 50,46" fill="none" stroke={INK} strokeWidth={14} />
      <path d="M50,16 C74,16 74,46 50,46" fill="none" stroke="#FFFFFF" strokeWidth={5} />
      <rect x={0} y={0} width={54} height={64} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={SW} />
      <rect x={3} y={24} width={48} height={14} fill="#B9A6F3" />
      <path d="M17,-8 q6,-8 0,-16 M35,-8 q6,-8 0,-16" stroke="#9AA0B5" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Fingers curled across the front of the mug, pointing towards `dir` (+1 right, -1 left). */
function WrapFingers({ x, y, dir, skin }: { x: number; y: number; dir: number; skin: string }) {
  return (
    <g>
      {[-15, -2, 11].map((dy, i) => (
        <g key={i}>
          <line x1={x} y1={y + dy} x2={x + dir * (17 - i * 2)} y2={y + dy + 2} stroke={INK} strokeWidth={19} strokeLinecap="round" />
          <line x1={x} y1={y + dy} x2={x + dir * (17 - i * 2)} y2={y + dy + 2} stroke={skin} strokeWidth={12} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

function HandShape({ side, arm, skin }: { side: 'near' | 'far'; arm: Arm; skin: string }) {
  const p = armPoints(side, arm);
  const h: Hand = arm.hand;
  const out: React.ReactNode[] = [];
  if (h === 'open' || h === 'count') {
    const base = Math.atan2(p.d2y, p.d2x);
    const n = h === 'count' ? 3 : 4;
    for (let i = 0; i < n; i++) {
      const a = base + (i - (n - 1) / 2) * 0.42;
      out.push(<Capsule key={i} x1={p.hx} y1={p.hy} x2={p.hx + Math.cos(a) * 34} y2={p.hy + Math.sin(a) * 34} w={13} fill={skin} />);
    }
  }
  if (h === 'thumb') out.push(<Capsule key="t" x1={p.hx} y1={p.hy - 6} x2={p.hx} y2={p.hy - 40} w={15} fill={skin} />);
  if (h === 'point') out.push(<Capsule key="p" x1={p.hx} y1={p.hy} x2={p.hx + p.d2x * 42} y2={p.hy + p.d2y * 42} w={13} fill={skin} />);
  if (h === 'mug' || h === 'wrap') {
    // Mug first, then the palm on its side edge and the fingers across its front: the whole hand is in front of the mug.
    const dir = h === 'mug' ? 1 : -1;
    return (
      <g>
        {h === 'mug' ? <Mug cx={p.hx + 20} cy={p.hy - 4} /> : null}
        <circle cx={p.hx} cy={p.hy} r={21} fill={skin} stroke={INK} strokeWidth={SW} />
        <WrapFingers x={p.hx + dir * 4} y={p.hy} dir={dir} skin={skin} />
      </g>
    );
  }
  return (
    <g>
      {out}
      <circle cx={p.hx} cy={p.hy} r={23} fill={skin} stroke={INK} strokeWidth={SW} />
    </g>
  );
}

function EyeShape({ x, y, eyes, look, lookY, big }: { x: number; y: number; eyes: Eyes; look: number; lookY: number; big: boolean }) {
  const px = x + look * 6, py = y + lookY * 5;
  const r = big ? 9 : 7.5;
  if (eyes === 'happy') return <path d={`M${x - 12},${y + 3} Q${x},${y - 11} ${x + 12},${y + 3}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (eyes === 'closed') return <path d={`M${x - 12},${y} Q${x},${y + 7} ${x + 12},${y}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (eyes === 'squint') return <line x1={x - 11} y1={y} x2={x + 11} y2={y} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
  if (eyes === 'wide')
    return (
      <g>
        <circle cx={x} cy={y} r={15} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <circle cx={px} cy={py} r={r} fill={INK} />
      </g>
    );
  return (
    <g>
      <circle cx={px} cy={py} r={r} fill={INK} />
      <circle cx={px + 2.5} cy={py - 3} r={2.4} fill="#FFFFFF" />
    </g>
  );
}

function MouthShape({ expr, level, cx, cy }: { expr: Expr; level: number; cx: number; cy: number }) {
  if (expr === 'talk') {
    if (level === 0) return <path d={`M${cx - 13},${cy - 2} Q${cx},${cy + 7} ${cx + 13},${cy - 2}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    const rx = [0, 11, 15, 17][level], ry = [0, 6, 11, 15][level];
    return (
      <g>
        <ellipse cx={cx} cy={cy + 2} rx={rx} ry={ry} fill="#7A2E3A" stroke={INK} strokeWidth={4.5} />
        {level >= 2 ? <ellipse cx={cx} cy={cy + 2 + ry * 0.45} rx={rx * 0.55} ry={ry * 0.35} fill="#E77A86" /> : null}
      </g>
    );
  }
  switch (expr) {
    case 'grin':
      return (
        <g>
          <path d={`M${cx - 22},${cy - 6} Q${cx},${cy + 30} ${cx + 22},${cy - 6} Z`} fill="#7A2E3A" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M${cx - 17},${cy - 3} L${cx + 17},${cy - 3} L${cx + 14},${cy + 3} L${cx - 14},${cy + 3} Z`} fill="#FFFFFF" />
        </g>
      );
    case 'o':
      return <ellipse cx={cx} cy={cy + 2} rx={9} ry={11} fill="#7A2E3A" stroke={INK} strokeWidth={4.5} />;
    case 'flat':
      return <line x1={cx - 12} y1={cy + 2} x2={cx + 12} y2={cy + 2} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case 'frown':
      return <path d={`M${cx - 14},${cy + 6} Q${cx},${cy - 4} ${cx + 14},${cy + 6}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    default:
      return <path d={`M${cx - 20},${cy - 4} Q${cx},${cy + 16} ${cx + 20},${cy - 4}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
  }
}

function JuneHead({ rig, mouth, blink }: { rig: Rig; mouth: { expr: Expr; level: number }; blink: boolean }) {
  const L = JUNE;
  const eyes: Eyes = blink && rig.eyes !== 'happy' && rig.eyes !== 'closed' ? 'closed' : rig.eyes;
  return (
    <g>
      {/* bun */}
      <circle cx={200} cy={60} r={46} fill="#3B2620" stroke={INK} strokeWidth={SW} />
      {[[-40, 58], [40, 58], [-22, 24], [22, 24], [0, 14]].map(([dx, dy], i) => (
        <circle key={i} cx={200 + dx} cy={dy + 18} r={16} fill="#3B2620" stroke={INK} strokeWidth={4} />
      ))}
      {/* face */}
      <circle cx={200} cy={178} r={92} fill={L.skin} stroke={INK} strokeWidth={SW} />
      {/* front hair */}
      <path d="M106,182 C96,95 150,76 200,76 C252,76 306,98 294,182 C282,140 248,112 198,114 C155,114 122,138 106,182 Z" fill="#3B2620" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {[[118, 150], [138, 118], [170, 98], [232, 98], [264, 118], [284, 150]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={15} fill="#3B2620" stroke={INK} strokeWidth={4} />
      ))}
      {/* cheeks, nose */}
      <ellipse cx={138} cy={224} rx={16} ry={9} fill={L.blush} opacity={0.75} />
      <ellipse cx={262} cy={224} rx={16} ry={9} fill={L.blush} opacity={0.75} />
      <path d="M197,204 Q205,212 198,218" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* eyes + glasses */}
      <EyeShape x={163} y={188} eyes={eyes} look={rig.look} lookY={rig.lookY} big={false} />
      <EyeShape x={237} y={188} eyes={eyes} look={rig.look} lookY={rig.lookY} big={false} />
      <circle cx={163} cy={186} r={28} fill="rgba(255,255,255,0.18)" stroke={INK} strokeWidth={5} />
      <circle cx={237} cy={186} r={28} fill="rgba(255,255,255,0.18)" stroke={INK} strokeWidth={5} />
      <path d="M191,184 Q200,178 209,184" stroke={INK} strokeWidth={5} fill="none" />
      {/* brows */}
      <line x1={142} y1={148 - rig.browL} x2={182} y2={146 - rig.browL + rig.browAngle} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={218} y1={146 - rig.browR + rig.browAngle} x2={258} y2={148 - rig.browR} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <MouthShape {...mouth} cx={200} cy={240} />
      {/* headphones */}
      <path d="M100,196 C88,40 312,40 300,196" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M100,196 C88,40 312,40 300,196" stroke="#7FD8BE" strokeWidth={11} fill="none" strokeLinecap="round" />
      <rect x={78} y={160} width={36} height={66} rx={16} fill="#7FD8BE" stroke={INK} strokeWidth={SW} />
      <rect x={286} y={160} width={36} height={66} rx={16} fill="#7FD8BE" stroke={INK} strokeWidth={SW} />
    </g>
  );
}

function JayHead({ rig, mouth, blink }: { rig: Rig; mouth: { expr: Expr; level: number }; blink: boolean }) {
  const L = JAY;
  const eyes: Eyes = blink && rig.eyes !== 'happy' && rig.eyes !== 'closed' ? 'closed' : rig.eyes;
  return (
    <g>
      <circle cx={110} cy={194} r={17} fill={L.skin} stroke={INK} strokeWidth={SW} />
      <circle cx={290} cy={194} r={17} fill={L.skin} stroke={INK} strokeWidth={SW} />
      <circle cx={200} cy={180} r={90} fill={L.skin} stroke={INK} strokeWidth={SW} />
      {/* messy hair */}
      <path
        d="M108,176 C96,112 126,74 168,70 L172,40 L196,64 L214,34 L230,66 L262,50 L256,82 C290,96 304,130 292,176 C282,146 262,126 236,126 L220,110 L204,130 L184,112 L168,132 C140,132 118,150 108,176 Z"
        fill="#241815"
        stroke={INK}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <ellipse cx={138} cy={226} rx={15} ry={8} fill={L.blush} opacity={0.6} />
      <ellipse cx={262} cy={226} rx={15} ry={8} fill={L.blush} opacity={0.6} />
      <path d="M197,206 Q206,215 198,222" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <EyeShape x={163} y={192} eyes={eyes} look={rig.look} lookY={rig.lookY} big />
      <EyeShape x={237} y={192} eyes={eyes} look={rig.look} lookY={rig.lookY} big />
      {/* very expressive eyebrows */}
      <path d={`M140,${160 - rig.browL} Q160,${150 - rig.browL} ${184},${158 - rig.browL + rig.browAngle}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M216,${158 - rig.browR + rig.browAngle} Q240,${150 - rig.browR} ${260},${160 - rig.browR}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
      <MouthShape {...mouth} cx={200} cy={244} />
    </g>
  );
}

function Torso({ who }: { who: 'june' | 'jay' }) {
  const L = who === 'june' ? JUNE : JAY;
  // Scoop neckline: the top edge dips under the neck, so no outline ever crosses it.
  const body = 'M58,600 C58,410 88,312 150,296 L166,296 Q200,338 234,296 L250,296 C312,312 342,410 342,600 Z';
  return (
    <g>
      <rect x={178} y={240} width={44} height={105} fill={L.skin} stroke={INK} strokeWidth={SW} />
      <path d={body} fill={L.torso} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {who === 'june' ? (
        <g>
          <path d="M166,298 Q200,338 234,298 L214,600 L186,600 Z" fill="#FFFFFF" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {[380, 430].map((y) => <circle key={y} cx={176} cy={y} r={5} fill="#7E66D9" />)}
        </g>
      ) : (
        <g>
          <path d="M118,306 C150,262 250,262 282,306 C250,330 150,330 118,306 Z" fill="#62C3A6" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <line x1={182} y1={318} x2={176} y2={392} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <line x1={218} y1={318} x2={224} y2={392} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <circle cx={176} cy={396} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <circle cx={224} cy={396} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </g>
  );
}

export function Character({ who, rig, mouthLevel, talking, blink }: { who: 'june' | 'jay'; rig: Rig; mouthLevel: number; talking: boolean; blink: boolean }) {
  const L = who === 'june' ? JUNE : JAY;
  const mouth = { expr: talking ? ('talk' as Expr) : rig.expr, level: mouthLevel };
  const leanScale = 1 + rig.lean * 0.06;
  return (
    <g transform={`translate(${rig.bodyX}, ${rig.bodyY}) translate(200 560) scale(${leanScale}) translate(-200 -560)`}>
      <Torso who={who} />
      <ArmShape side="far" arm={rig.far} sleeve={L.sleeve} />
      <ArmShape side="near" arm={rig.near} sleeve={L.sleeve} />
      <g transform={`translate(${rig.headX}, ${rig.headY}) rotate(${rig.headTilt} 200 270)`}>
        {who === 'june' ? <JuneHead rig={rig} mouth={mouth} blink={blink} /> : <JayHead rig={rig} mouth={mouth} blink={blink} />}
      </g>
      <HandShape side="far" arm={rig.far} skin={L.skin} />
      <HandShape side="near" arm={rig.near} skin={L.skin} />
    </g>
  );
}
