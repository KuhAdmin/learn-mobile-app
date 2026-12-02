// Our own "Get it on Google Play" badge, drawn in our branding. No Google artwork: an ink pill, our teal play glyph,
// and the store's name in our type. (Google's official badge may not be recoloured or restyled, so we don't use it.)
import React from 'react';

export const BADGE = { ink: '#111111', teal: '#2A9D8F', white: '#FFFFFF' } as const;

export function PlayBadge({ font, scale = 1, style }: { font: string; scale?: number; style?: React.CSSProperties }) {
  const k = scale;
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 22 * k, background: BADGE.ink, borderRadius: 30 * k,
        padding: `${16 * k}px ${40 * k}px ${16 * k}px ${18 * k}px`, boxShadow: `0 ${12 * k}px ${26 * k}px rgba(17,17,17,0.22)`, ...style,
      }}
    >
      <svg width={84 * k} height={84 * k} viewBox="0 0 84 84" style={{ flexShrink: 0 }}>
        <circle cx={42} cy={42} r={42} fill={BADGE.teal} />
        {/* rounded play arrow, nudged right so it looks centred */}
        <path d="M34 25.5 Q31 23.8 31 27.3 L31 56.7 Q31 60.2 34 58.5 L59 44.6 Q62 42 59 39.4 Z" fill={BADGE.white} />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', color: BADGE.white, fontFamily: font, lineHeight: 1 }}>
        <span style={{ fontSize: 24 * k, fontWeight: 700, letterSpacing: 3 * k, opacity: 0.85 }}>GET IT ON</span>
        <span style={{ fontSize: 50 * k, fontWeight: 800, marginTop: 6 * k, letterSpacing: -0.5 * k }}>Google Play</span>
      </div>
    </div>
  );
}
