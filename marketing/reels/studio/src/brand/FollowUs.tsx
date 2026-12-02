// "Follow us": round platform chips in our colours, with the usernames from .env.social.
//   - one shared username (or a single platform): a row of chips with "@handle" underneath
//   - different usernames: a compact list, one chip + "@handle" per line (long handles never collide)
// Renders nothing when no username is filled in.
import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { LIST_CHIP, followHeight, handleLabels, type Social } from './social';

export { followHeight };
import { ICONS } from './socialIcons';

export type FollowTheme = {
  font: string;
  chip: string;
  /** chip outline, or null for none */
  ring: string | null;
  glyph: string;
  heading: string;
  handle: string;
};

/** Reels: white chips with an ink ring and teal glyphs, on the app's pale aqua. */
export const REEL_FOLLOW = (font: string): FollowTheme => ({ font, chip: '#FFFFFF', ring: '#2A2A35', glyph: '#2A9D8F', heading: '#1F7A6F', handle: '#2A2A35' });
/** Explainer / store: teal chips with white glyphs, on aqua. */
export const STORE_FOLLOW = (font: string): FollowTheme => ({ font, chip: '#2A9D8F', ring: null, glyph: '#FFFFFF', heading: '#2A9D8F', handle: '#2A2A35' });

function Chip({ s, size, theme, pop }: { s: Social; size: number; theme: FollowTheme; pop: number }) {
  const g = ICONS[s.platform];
  const box = size * 0.46;
  const m = Math.max(g.w, g.h);
  return (
    <div
      style={{
        width: size, height: size, borderRadius: size / 2, background: theme.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        border: theme.ring ? `${Math.max(3, size / 20)}px solid ${theme.ring}` : undefined, boxSizing: 'border-box', boxShadow: '0 8px 18px rgba(17,17,17,0.14)', transform: `scale(${pop})`,
      }}
    >
      <svg viewBox={`0 0 ${g.w} ${g.h}`} style={{ width: (box * g.w) / m, height: (box * g.h) / m }}>
        <path d={g.path} fill={theme.glyph} />
      </svg>
    </div>
  );
}

export function FollowUs({ social, theme, from, size = 96 }: { social: Social[]; theme: FollowTheme; from: number; size?: number }) {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  if (!social.length) return null;
  const { shared, each } = handleLabels(social);
  const head = spring({ frame: f, fps, config: { damping: 200 } });
  const pop = (i: number) => spring({ frame: f - 4 - 3 * i, fps, config: { damping: 12, stiffness: 180 } });
  const heading = <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 6, color: theme.heading, height: 34, opacity: head }}>FOLLOW US</div>;

  if (shared || social.length === 1) {
    const label = shared ?? `@${social[0].handle}`;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: theme.font }}>
        {heading}
        <div style={{ display: 'flex', gap: social.length > 4 ? 26 : 36, marginTop: 18 }}>
          {social.map((s, i) => <Chip key={s.platform} s={s} size={size} theme={theme} pop={pop(i)} />)}
        </div>
        <div style={{ marginTop: 18, height: 40, fontSize: 36, fontWeight: 800, color: theme.handle, opacity: head }}>{label}</div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: theme.font }}>
      {heading}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        {social.map((s, i) => (
          <div key={s.platform} style={{ display: 'flex', alignItems: 'center', gap: 18, height: LIST_CHIP, opacity: Math.min(1, pop(i) * 1.5) }}>
            <Chip s={s} size={LIST_CHIP} theme={theme} pop={pop(i)} />
            <div style={{ fontSize: 34, fontWeight: 800, color: theme.handle, whiteSpace: 'nowrap' }}>{each[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
