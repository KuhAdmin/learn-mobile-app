// Opening cover: "EPISODE n" pill over the title card, in the reels' banner style. Fully drawn on frame 0 (it's the
// thumbnail), then it shrinks away so the hook banner or cutaway can pop in.
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { INK } from './Character';
import { COVER_FRAMES, cover } from './coverLayout';
import { ZONE_LEFT, ZONE_TOP, ZONE_W } from './layout';
import { C, fontFamily } from './theme';

function Squiggle({ width }: { width: number }) {
  const n = Math.max(4, Math.round(width / 46));
  const step = width / n;
  let d = `M 4 13`;
  for (let i = 0; i < n; i++) d += ` q ${step / 4} -10 ${step / 2} 0 t ${step / 2} 0`;
  return (
    <svg width={width + 8} height={cover.squiggle} viewBox={`0 0 ${width + 8} ${cover.squiggle}`} style={{ display: 'block' }}>
      <path d={d} fill="none" stroke={C.wrong} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cover({ episode, title }: { episode: number; title: string }) {
  const f = useCurrentFrame();
  if (f >= COVER_FRAMES) return null;
  const out = interpolate(f, [COVER_FRAMES - 5, COVER_FRAMES], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fs = cover.fontSize(title);
  return (
    <div
      style={{
        position: 'absolute', left: ZONE_LEFT, width: ZONE_W, top: ZONE_TOP, height: cover.height(title), display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: cover.gap, fontFamily, opacity: out, transform: `scale(${0.85 + 0.15 * out})`, transformOrigin: 'center top',
      }}
    >
      <div
        style={{
          height: cover.pill, display: 'flex', alignItems: 'center', padding: '0 34px', borderRadius: cover.pill / 2, background: C.teal,
          border: `5px solid ${INK}`, boxSizing: 'border-box', color: C.white, fontWeight: 900, fontSize: 36, letterSpacing: 5,
        }}
      >
        EPISODE {episode}
      </div>
      <div
        style={{
          height: cover.cardHeight(title), boxSizing: 'border-box', background: C.white, border: `${cover.border}px solid ${INK}`, borderRadius: 40,
          padding: `${cover.pad}px 44px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          maxWidth: ZONE_W, transform: 'rotate(-2deg)', boxShadow: '0 14px 0 rgba(42,42,53,0.18)',
        }}
      >
        <div style={{ fontWeight: 900, fontSize: fs, lineHeight: 1.05, color: INK, textAlign: 'center' }}>{title}</div>
        <Squiggle width={Math.min(cover.textWidth(), title.length * fs * 0.5)} />
      </div>
    </div>
  );
}
