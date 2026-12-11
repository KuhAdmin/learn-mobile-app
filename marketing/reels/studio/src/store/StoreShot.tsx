// One Play Store screenshot: a learning-outcome caption over a framed app screenshot, on the app's aqua palette.
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { PhoneFrame } from './PhoneFrame';
import { CAPTION, MARGIN, P, SUB, TEXT_TOP, WIDE_STORE, layout, phoneScale, phoneSize, runs, wideTextHeight, widePhone, type Slide, type StoreShotProps } from './slides';

const serif = loadFraunces('normal', { weights: ['700'], subsets: ['latin'] }).fontFamily;
const sans = loadInter('normal', { weights: ['500'], subsets: ['latin'] }).fontFamily;

/** Soft background shapes; the accent swaps which colour leads so neighbouring slides alternate. */
function Backdrop({ accent, wide }: { accent: 'mint' | 'salmon'; wide?: boolean }) {
  const [a, b] = accent === 'mint' ? [P.mint, P.peach] : [P.salmon, P.mintCard];
  if (wide) {
    const m = accent === 'mint';
    return (
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <circle cx={m ? 1760 : 1700} cy={m ? 820 : 180} r={380} fill={a} opacity={0.55} />
        <circle cx={m ? 180 : 140} cy={m ? 980 : 940} r={300} fill={b} opacity={0.8} />
        <circle cx={m ? 1150 : 1240} cy={m ? 90 : 1010} r={110} fill={b} opacity={0.6} />
        <circle cx={m ? 90 : 1860} cy={m ? 80 : 60} r={44} fill={a} opacity={0.5} />
      </svg>
    );
  }
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <circle cx={accent === 'mint' ? 980 : 100} cy={1080} r={430} fill={a} opacity={0.55} />
      <circle cx={accent === 'mint' ? 90 : 990} cy={1620} r={330} fill={b} opacity={0.8} />
      <circle cx={accent === 'mint' ? 120 : 960} cy={150} r={120} fill={b} opacity={0.6} />
      <circle cx={accent === 'mint' ? 1010 : 70} cy={70} r={46} fill={a} opacity={0.5} />
    </svg>
  );
}

function CaptionText({ slide, size, subSize, gap }: { slide: Slide; size: number; subSize: number; gap: number }) {
  return (
    <>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: size, lineHeight: CAPTION.lineHeight, color: P.ink, letterSpacing: -1 }}>
        {runs(slide.caption).map((r, i) => (
          <span key={i} style={r.hi ? { color: P.teal } : undefined}>{r.text}</span>
        ))}
      </div>
      <div style={{ marginTop: gap, fontFamily: sans, fontWeight: 500, fontSize: subSize, lineHeight: SUB.lineHeight, color: P.inkMuted }}>{slide.sub}</div>
    </>
  );
}

/** 16:9: phone on the left, caption ranged left and centred vertically on the right. */
function WideShot({ slide, src, rawW, rawH }: StoreShotProps) {
  const L = WIDE_STORE;
  const { w: phoneW, h: phoneH } = phoneSize(rawW, rawH);
  const ph = widePhone(rawW, rawH);
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <Backdrop accent={slide.accent} wide />
      <div style={{ position: 'absolute', left: L.text.x, width: L.text.w, top: (L.h - wideTextHeight(slide)) / 2 }}>
        <CaptionText slide={slide} size={L.text.captionSize} subSize={L.text.subSize} gap={L.text.gap} />
      </div>
      <div style={{ position: 'absolute', left: ph.x, top: ph.y, width: phoneW, height: phoneH, transform: `scale(${ph.k})`, transformOrigin: 'top left' }}>
        <PhoneFrame src={src} rawW={rawW} rawH={rawH} top={0} label={slide.screen} />
      </div>
    </AbsoluteFill>
  );
}

export function StoreShot(props: StoreShotProps) {
  if (props.wide) return <WideShot {...props} />;
  const { slide, src, rawW, rawH } = props;
  const { phoneTop } = layout(slide);
  const { w: phoneW, h: phoneH } = phoneSize(rawW, rawH);
  const k = props.phoneK ?? phoneScale([slide], rawW, rawH);
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <Backdrop accent={slide.accent} />
      <div style={{ position: 'absolute', top: TEXT_TOP, left: MARGIN, right: MARGIN, textAlign: 'center' }}>
        <CaptionText slide={slide} size={CAPTION.size} subSize={SUB.size} gap={SUB.gap} />
      </div>
      {/* Scaled to fit above BOTTOM_MARGIN, top-centre anchored so the gap under the caption stays. */}
      <div style={{ position: 'absolute', top: phoneTop, left: '50%', marginLeft: -phoneW / 2, width: phoneW, height: phoneH, transform: `scale(${k})`, transformOrigin: 'top center' }}>
        <PhoneFrame src={src} rawW={rawW} rawH={rawH} top={0} label={slide.screen} />
      </div>
    </AbsoluteFill>
  );
}
