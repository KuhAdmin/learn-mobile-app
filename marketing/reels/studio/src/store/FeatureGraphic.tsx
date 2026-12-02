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
const LOGO_W = 300;
const LOGO_H = Math.round((LOGO_W * 816) / 937); // learn-logo.png is 937×816

export function FeatureGraphic() {
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${FEATURE.w} ${FEATURE.h}`} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={960} cy={470} r={190} fill={P.salmon} opacity={0.35} />
        <circle cx={70} cy={460} r={150} fill={P.mint} opacity={0.45} />
        <circle cx={600} cy={40} r={60} fill={P.peach} opacity={0.7} />
        <circle cx={40} cy={50} r={26} fill={P.salmon} opacity={0.4} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 56 }}>
        <Img src={staticFile('store/learn-logo.png')} style={{ width: LOGO_W, height: LOGO_H, filter: 'drop-shadow(0 10px 18px rgba(17,17,17,0.12))' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 64, lineHeight: 1.05, color: P.ink, letterSpacing: -1 }}>
            Grammar
            <br />
            Made <span style={{ color: P.teal }}>Easy</span>
          </div>
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 30, color: P.inkMuted }}>by Kuhedu</div>
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 22, color: P.inkMuted, marginTop: 10 }}>Short lessons · quick checks · daily practice</div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
