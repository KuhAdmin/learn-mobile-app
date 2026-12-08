// Play Store feature graphic (1024×500): the Kuhedu "Learn" lockup beside "Grammar Made Easy by Kuhedu",
// on the app's pale aqua. Rendered by pipeline/store.ts to marketing/creatives/play-store/feature-graphic.png.
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { P } from './slides';

const serif = loadFraunces('normal', { weights: ['700'], subsets: ['latin'] }).fontFamily;
const sans = loadInter('normal', { weights: ['500', '600'], subsets: ['latin'] }).fontFamily;

export const FEATURE = { w: 1024, h: 500 } as const;
const LOGO_W = 270;
/** Left and right zones (logo, text); the middle ~260 px stays clear for Play's video play button. */
const SIDE = { left: 56, w: 330 };
const LOGO_H = Math.round((LOGO_W * 816) / 937); // learn-logo.png is 937×816

export function FeatureGraphic() {
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${FEATURE.w} ${FEATURE.h}`} style={{ position: 'absolute', inset: 0 }}>
        {/* the centre is kept clear: Play draws the promo video's play button there */}
        <circle cx={512} cy={250} r={92} fill={P.mint} opacity={0.35} />
        <circle cx={980} cy={480} r={170} fill={P.salmon} opacity={0.3} />
        <circle cx={40} cy={470} r={130} fill={P.mint} opacity={0.4} />
        <circle cx={590} cy={30} r={46} fill={P.peach} opacity={0.75} />
        <circle cx={430} cy={460} r={18} fill={P.salmon} opacity={0.5} />
        <circle cx={44} cy={44} r={20} fill={P.salmon} opacity={0.4} />
      </svg>
      <div style={{ position: 'absolute', left: SIDE.left, width: SIDE.w, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('store/learn-logo.png')} style={{ width: LOGO_W, height: LOGO_H, filter: 'drop-shadow(0 10px 18px rgba(17,17,17,0.12))' }} />
      </div>
      <div style={{ position: 'absolute', right: SIDE.left, width: SIDE.w, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 60, lineHeight: 1.04, color: P.ink, letterSpacing: -1 }}>
          Grammar
          <br />
          Made <span style={{ color: P.teal }}>Easy</span>
        </div>
        <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 28, color: P.inkMuted }}>by Kuhedu</div>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 21, lineHeight: 1.35, color: P.inkMuted, marginTop: 8 }}>
          Short lessons · quick checks
          <br />
          daily practice
        </div>
      </div>
    </AbsoluteFill>
  );
}
