// End card: the Kuhedu "Learn" lockup on the app's pale aqua, "Get the basics right.", "Grammar Made Easy by Kuhedu", our "Get it on Google Play" badge and the
// "Follow us" row (usernames from .env.social). The stack is kept above Instagram's bottom overlay.
import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FollowUs, REEL_FOLLOW, followHeight } from './brand/FollowUs';
import { PlayBadge } from './brand/PlayBadge';
import type { Social } from './brand/social';
import { H, MOUTH_LIMIT } from './layout';
import { C, fontFamily } from './theme';

const LOGO_W = 400;
const LOGO_H = Math.round((LOGO_W * 816) / 937); // learn-logo.png is 937×816
const TAG = 100;
const BY = 46;
const BADGE_H = 116;
const GAP = 44;

export function EndCard({ from, social }: { from: number; social: Social[] }) {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const fade = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const logo = spring({ frame: f - 3, fps, config: { damping: 12 } });
  const text = spring({ frame: f - 10, fps, config: { damping: 14 } });
  const badge = spring({ frame: f - 16, fps, config: { damping: 13, stiffness: 160 } });
  const follow = followHeight(social);
  const total = LOGO_H + GAP + TAG + 8 + BY + GAP + BADGE_H + (follow ? GAP + 10 + follow : 0);
  // Centred, but never running into the platforms' caption/buttons area at the bottom.
  const top = Math.max(140, Math.min((H - total) / 2, MOUTH_LIMIT - 20 - total));
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, opacity: fade, fontFamily }}>
      <div style={{ position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: GAP }}>
        <Img src={staticFile('brand/learn-logo.png')} style={{ width: LOGO_W, height: LOGO_H, transform: `scale(${logo})`, filter: 'drop-shadow(0 16px 26px rgba(31,122,111,0.22))' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: text, transform: `translateY(${(1 - text) * 40}px)` }}>
          <div style={{ height: TAG, display: 'flex', alignItems: 'center', fontWeight: 900, fontSize: 92, color: C.teal, lineHeight: 1.05 }}>Get the basics right.</div>
          <div style={{ height: BY, display: 'flex', alignItems: 'center', fontWeight: 800, fontSize: 40, color: C.ink, letterSpacing: 0.5 }}>Grammar Made Easy by Kuhedu</div>
        </div>
        <div style={{ height: BADGE_H, display: 'flex', alignItems: 'center', transform: `scale(${badge})` }}>
          <PlayBadge font={fontFamily} />
        </div>
        {follow ? (
          <div style={{ marginTop: 10 }}>
            <FollowUs social={social} theme={REEL_FOLLOW(fontFamily)} from={from + 22} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
