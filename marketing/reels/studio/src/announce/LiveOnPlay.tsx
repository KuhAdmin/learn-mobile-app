// Launch announcement: "We're live on Google Play" (9:16 and 16:9 stills), rendered by pipeline/announce.ts.
// Brand: the Kuhedu "Learn" lockup, the app palette, Fraunces + Inter, our Play badge and the Follow-us row.
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FollowUs, STORE_FOLLOW } from '../brand/FollowUs';
import { PlayBadge } from '../brand/PlayBadge';
import type { Social } from '../brand/social';
import { PhoneFrame } from '../store/PhoneFrame';
import { P, PHONE } from '../store/slides';

const serif = loadFraunces('normal', { weights: ['700'], subsets: ['latin'] }).fontFamily;
const sans = loadInter('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin'] }).fontFamily;

export const ANNOUNCE = {
  name: 'Easy English Grammar by Kuhedu',
} as const;

export type LiveOnPlayProps = { screen: string; rawW: number; rawH: number; social: Social[]; wide?: boolean };

const LOGO_RATIO = 816 / 937; // learn-logo.png
/** A still: springs in the follow row are long finished. */
const SETTLED = -600;

function Confetti({ w, h }: { w: number; h: number }) {
  // Fixed positions (fractions of the frame), so every render is identical.
  const bits: [number, number, string, 'dot' | 'dash', number][] = [
    [0.08, 0.06, P.salmon, 'dot', 0], [0.2, 0.14, P.teal, 'dash', 30], [0.86, 0.08, P.mint, 'dash', -25], [0.93, 0.18, P.salmon, 'dot', 0],
    [0.72, 0.05, P.peach, 'dot', 0], [0.05, 0.3, P.mint, 'dash', 60], [0.95, 0.34, P.teal, 'dot', 0], [0.12, 0.44, P.peach, 'dash', -40],
    [0.9, 0.5, P.salmon, 'dash', 20], [0.04, 0.62, P.teal, 'dot', 0], [0.6, 0.12, P.teal, 'dot', 0], [0.36, 0.04, P.salmon, 'dash', -15],
  ];
  const u = Math.min(w, h);
  return (
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }}>
      <circle cx={w * 0.92} cy={h * 0.72} r={u * 0.36} fill={P.mint} opacity={0.4} />
      <circle cx={w * 0.06} cy={h * 0.88} r={u * 0.28} fill={P.peach} opacity={0.75} />
      {bits.map(([x, y, c, kind, rot], i) =>
        kind === 'dot' ? (
          <circle key={i} cx={x * w} cy={y * h} r={u * 0.012} fill={c} />
        ) : (
          <rect key={i} x={x * w - u * 0.022} y={y * h - u * 0.006} width={u * 0.044} height={u * 0.012} rx={u * 0.006} fill={c} transform={`rotate(${rot} ${x * w} ${y * h})`} />
        ),
      )}
    </svg>
  );
}

function LivePill({ size }: { size: number }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.4, padding: `${size * 0.35}px ${size * 0.9}px`, borderRadius: 999, background: P.teal, color: P.white, fontFamily: sans, fontWeight: 800, fontSize: size, letterSpacing: size * 0.18 }}>
      <span style={{ width: size * 0.5, height: size * 0.5, borderRadius: size, background: P.white, boxShadow: `0 0 0 ${size * 0.22}px rgba(255,255,255,0.35)` }} />
      NOW LIVE
    </div>
  );
}

function Headline({ size, align }: { size: number; align: 'center' | 'left' }) {
  return (
    <div style={{ fontFamily: serif, fontWeight: 700, fontSize: size, lineHeight: 1.05, color: P.ink, letterSpacing: -1, textAlign: align }}>
      We’re live on
      <br />
      <span style={{ color: P.teal }}>Google Play</span>
    </div>
  );
}

/** The phone at `scale`, its top-left at (x, y). */
function Phone({ screen, rawW, rawH, x, y, scale, rotate = 0 }: { screen: string; rawW: number; rawH: number; x: number; y: number; scale: number; rotate?: number }) {
  const w = PHONE.screenW + 2 * PHONE.bezel;
  const h = (PHONE.screenW * rawH) / rawW + 2 * PHONE.bezel;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg) scale(${scale})`, transformOrigin: 'top left' }}>
      <PhoneFrame src={screen} rawW={rawW} rawH={rawH} top={0} label="Learning path" />
    </div>
  );
}

export function LiveOnPlay({ screen, rawW, rawH, social, wide }: LiveOnPlayProps) {
  const W = wide ? 1920 : 1080;
  const H = wide ? 1080 : 1920;
  const follow = social.length ? <FollowUs social={social} theme={STORE_FOLLOW(sans)} from={SETTLED} size={wide ? 70 : 76} /> : null;

  if (wide) {
    const logoW = 250;
    return (
      <AbsoluteFill style={{ background: P.bg }}>
        <Confetti w={W} h={H} />
        <Phone screen={screen} rawW={rawW} rawH={rawH} x={1270} y={90} scale={0.56} rotate={-4} />
        <div style={{ position: 'absolute', left: 150, top: 0, bottom: 0, width: 960, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 30 }}>
          <Img src={staticFile('announce/learn-logo.png')} style={{ width: logoW, height: logoW * LOGO_RATIO }} />
          <LivePill size={30} />
          <Headline size={120} align="left" />
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 40, color: P.inkMuted }}>{ANNOUNCE.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 56, marginTop: 10 }}>
            <PlayBadge font={sans} style={{ flexShrink: 0, whiteSpace: 'nowrap' }} />
            {follow}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const logoW = 300;
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <Confetti w={W} h={H} />
      <div style={{ position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
        <Img src={staticFile('announce/learn-logo.png')} style={{ width: logoW, height: logoW * LOGO_RATIO }} />
        <LivePill size={32} />
        <Headline size={124} align="center" />
        <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 44, color: P.inkMuted }}>{ANNOUNCE.name}</div>
      </div>
      <Phone screen={screen} rawW={rawW} rawH={rawH} x={(W - 740 * 0.62) / 2} y={1010} scale={0.62} />
      <div
        style={{
          position: 'absolute', left: 90, right: 90, top: 1520, padding: '28px 0 30px', borderRadius: 44, background: P.white,
          boxShadow: '0 24px 60px rgba(17,17,17,0.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
        }}
      >
        <PlayBadge font={sans} />
        {follow}
      </div>
    </AbsoluteFill>
  );
}
