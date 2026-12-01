// End card: the logo on lavender, "Get the basics right." and a small "On Google Play".
import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { INK } from './Character';
import { C, fontFamily } from './theme';

export function EndCard({ from }: { from: number }) {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const fade = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const logo = spring({ frame: f - 3, fps, config: { damping: 12 } });
  const text = spring({ frame: f - 12, fps, config: { damping: 14 } });
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.lavender, opacity: fade, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 60, fontFamily }}>
      <div style={{ width: 440, height: 440, borderRadius: 96, overflow: 'hidden', transform: `scale(${logo})`, boxShadow: '0 22px 50px rgba(107,63,214,0.28)' }}>
        <Img src={staticFile('brand/app-logo.png')} style={{ width: '100%', height: '100%' }} />
      </div>
      <div style={{ fontWeight: 900, fontSize: 92, color: C.purple, textAlign: 'center', lineHeight: 1.05, opacity: text, transform: `translateY(${(1 - text) * 40}px)` }}>
        Get the basics right.
      </div>
      <div style={{ fontWeight: 800, fontSize: 40, color: INK, background: C.white, border: `5px solid ${INK}`, borderRadius: 999, padding: '14px 36px', opacity: text }}>
        On Google Play
      </div>
    </div>
  );
}
