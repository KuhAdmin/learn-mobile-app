// The Learn explainer video: the 8 Play Store screens in a phone, with a voiceover, a pan-and-zoom per screen,
// tap ripples and word-pop captions. One component renders both 9:16 (TALL) and 16:9 (WIDE).
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FollowUs, STORE_FOLLOW, followHeight } from '../brand/FollowUs';
import { PlayBadge } from '../brand/PlayBadge';
import type { Social } from '../brand/social';
import { PhoneFrame } from '../store/PhoneFrame';
import { P, lines, plain, runs } from '../store/slides';
import { PHONE_W, TALL, WIDE, beatAt, phoneH, screenPoint, view, type BeatProps, type ExplainerProps, type Stage } from './layout';

const serif = loadFraunces('normal', { weights: ['700'], subsets: ['latin'] }).fontFamily;
const sans = loadInter('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin'] }).fontFamily;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Soft shapes that drift slowly; the accent decides which colour leads. */
function Backdrop({ stage, accent }: { stage: Stage; accent: 'mint' | 'salmon' }) {
  const f = useCurrentFrame();
  const [a, b] = accent === 'mint' ? [P.mint, P.peach] : [P.salmon, P.mintCard];
  const d = (s: number, amp: number) => Math.sin(f / s) * amp;
  const { w, h } = stage;
  return (
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }}>
      <circle cx={w * 0.9 + d(70, 30)} cy={h * 0.56 + d(90, 24)} r={Math.min(w, h) * 0.4} fill={a} opacity={0.5} />
      <circle cx={w * 0.08 + d(80, 26)} cy={h * 0.85 + d(60, 20)} r={Math.min(w, h) * 0.3} fill={b} opacity={0.75} />
      <circle cx={w * 0.12 + d(50, 14)} cy={h * 0.08 + d(65, 12)} r={Math.min(w, h) * 0.11} fill={b} opacity={0.6} />
      <circle cx={w * 0.94 + d(45, 10)} cy={h * 0.04 + d(55, 10)} r={Math.min(w, h) * 0.045} fill={a} opacity={0.5} />
    </svg>
  );
}

/** Frames after which every entrance animation has finished. */
const SETTLED = 120;

/** Caption with each word springing in; `*highlighted*` words in teal. */
function Caption({ beat, stage, top, center, width }: { beat: BeatProps; stage: Stage; top?: number; center?: boolean; width?: number }) {
  // The hook opens the video: it is fully drawn on frame 0 so the first frame works as the thumbnail.
  const now = useCurrentFrame() - beat.from;
  const f = beat.kind === 'hook' ? SETTLED : now;
  const { fps } = useVideoConfig();
  const t = stage.text;
  const align = center ? 'center' : t.align;
  const words = runs(beat.caption).flatMap((r) => r.text.split(/(\s+)/).filter(Boolean).map((w) => ({ w, hi: r.hi })));
  let k = 0;
  const sub = spring({ frame: f - 10, fps, config: { damping: 200 } });
  return (
    <div style={top === undefined ? { position: 'relative', width: width ?? stage.w - 120, textAlign: align } : { position: 'absolute', left: center ? 60 : t.x, width: center ? stage.w - 120 : t.w, top, textAlign: align }}>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: t.captionSize, lineHeight: 1.1, color: P.ink, letterSpacing: -1 }}>
        {words.map((x, i) => {
          if (/^\s+$/.test(x.w)) return <span key={i}>{x.w}</span>;
          const s = spring({ frame: f - 3 - 2.5 * k++, fps, config: { damping: 14, stiffness: 190 } });
          return (
            <span key={i} style={{ display: 'inline-block', color: x.hi ? P.teal : P.ink, opacity: Math.min(1, s * 1.6), transform: `translateY(${(1 - s) * 26}px) scale(${0.85 + 0.15 * s})` }}>
              {x.w}
            </span>
          );
        })}
      </div>
      <div style={{ marginTop: 24, fontFamily: sans, fontWeight: 500, fontSize: t.subSize, lineHeight: 1.25, color: P.inkMuted, opacity: sub, transform: `translateY(${(1 - sub) * 14}px)` }}>
        {beat.sub}
      </div>
    </div>
  );
}

/** Caption block height, estimated the same way the screenshot slides are. */
function captionHeight(beat: BeatProps, stage: Stage, width: number) {
  const t = stage.text;
  return lines(plain(beat.caption), t.captionSize, 0.5, width) * t.captionSize * 1.1 + 24 + lines(beat.sub, t.subSize, 0.52, width) * t.subSize * 1.25;
}

/** One screenshot under its pan-and-zoom, plus the tap ripple. */
function Screen({ beat, opacity }: { beat: BeatProps; opacity: number }) {
  const f = useCurrentFrame() - beat.from;
  const { fps } = useVideoConfig();
  const rawW = beat.rawW!;
  const v = view(beat.focus, f / beat.frames, rawW, beat.rawH!);
  let ripple: React.ReactNode = null;
  if (beat.tap) {
    const at = Math.round(beat.tap.at * beat.frames);
    const pt = screenPoint(beat.tap, v, rawW);
    const press = spring({ frame: f - at, fps, config: { damping: 18, stiffness: 220 } });
    const ring = interpolate(f - at, [0, 16], [0, 1], clamp);
    const gone = interpolate(f - at, [10, 26], [1, 0], clamp);
    if (f >= at - 2) {
      ripple = (
        <>
          <div style={{ position: 'absolute', left: pt.x - 60, top: pt.y - 60, width: 120, height: 120, borderRadius: 60, border: `6px solid ${P.teal}`, transform: `scale(${0.3 + 0.9 * ring})`, opacity: (1 - ring) * 0.9 }} />
          <div style={{ position: 'absolute', left: pt.x - 34, top: pt.y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(17,17,17,0.28)', border: '4px solid rgba(255,255,255,0.9)', transform: `scale(${press})`, opacity: gone }} />
        </>
      );
    }
  }
  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      <Img src={staticFile(beat.src!)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', transformOrigin: '0 0', transform: `translate(${v.tx}px, ${v.ty}px) scale(${v.z})` }} />
      {ripple}
    </div>
  );
}

/** learn-logo.png is 937×816. */
const LOGO_RATIO = 816 / 937;

/** Logo moment for the hook. */
function Brand({ beat, stage }: { beat: BeatProps; stage: Stage }) {
  // Fully drawn on frame 0 (the thumbnail), with a gentle breathe instead of a pop-in from nothing.
  const f = useCurrentFrame() - beat.from;
  const s = 1 + 0.02 * Math.sin((f / 30) * Math.PI);
  const wide = stage.w > stage.h;
  // The Kuhedu "Learn" lockup (assets/brand/learn-logo.png).
  const logoW = wide ? 340 : 440;
  const logoH = logoW * LOGO_RATIO;
  const block = logoH + 60 + captionHeight(beat, stage, stage.w - 120);
  const top = (stage.h - block) / 2;
  return (
    <>
      <Img
        src={staticFile('explainer/learn-logo.png')}
        style={{ position: 'absolute', left: (stage.w - logoW) / 2, top, width: logoW, height: logoH, transform: `scale(${s})`, filter: 'drop-shadow(0 18px 28px rgba(17,17,17,0.18))' }}
      />
      <Caption beat={beat} stage={stage} top={top + logoH + 60} center />
    </>
  );
}

/**
 * End card: logo, call to action, our Google Play badge and the Follow-us row.
 * 9:16 stacks everything; 16:9 puts the follow block in a second column when there is one.
 */
function EndBrand({ beat, stage, social }: { beat: BeatProps; stage: Stage; social: Social[] }) {
  const f = useCurrentFrame() - beat.from;
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 140 } });
  const badge = spring({ frame: f - 18, fps, config: { damping: 13, stiffness: 160 } });
  const wide = stage.w > stage.h;
  const follow = followHeight(social) > 0;
  const twoCols = wide && follow;
  const logoW = wide ? (twoCols ? 280 : 300) : follow ? 340 : 420;
  const brand = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: wide ? 36 : 48 }}>
      <Img src={staticFile('explainer/learn-logo.png')} style={{ width: logoW, height: logoW * LOGO_RATIO, transform: `scale(${s})`, filter: 'drop-shadow(0 18px 28px rgba(17,17,17,0.18))' }} />
      <Caption beat={beat} stage={stage} center width={twoCols ? 1060 : stage.w - 120} />
      <div style={{ transform: `scale(${badge})` }}>
        <PlayBadge font={sans} />
      </div>
    </div>
  );
  const followBlock = follow ? <FollowUs social={social} theme={STORE_FOLLOW(sans)} from={beat.from + 26} /> : null;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: twoCols ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: twoCols ? 90 : 56 }}>
      {brand}
      {followBlock}
    </div>
  );
}

export function Explainer({ beats, sfx, social = [], wide }: ExplainerProps & { wide?: boolean }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stage = wide ? WIDE : TALL;
  if (!beats.length) return <AbsoluteFill style={{ background: P.bg }} />;
  const i = beatAt(beats, f);
  const beat = beats[i];
  const prev = i > 0 ? beats[i - 1] : null;
  const screens = beats.filter((b) => b.kind === 'screen');
  const first = screens[0];
  const last = screens[screens.length - 1];

  // The phone rises in as the first screen starts and drops away when the end card begins.
  const rise = first ? spring({ frame: f - first.from + 6, fps, config: { damping: 200 }, durationInFrames: 18 }) : 0;
  const lastEnd = last ? last.from + last.frames : 0;
  const drop = spring({ frame: f - lastEnd, fps, config: { damping: 200 }, durationInFrames: 14 });
  const off = stage.h - stage.phone.y + 40;
  const phoneY = stage.phone.y + off * (1 - rise) + off * drop;
  const showPhone = beat.kind === 'screen' || (prev?.kind === 'screen' && f - beat.from < 16) || (beat.kind === 'hook' && f >= (first?.from ?? 0) - 8);

  // Screen cross-fade into the new beat.
  const fade = interpolate(f - beat.from, [0, 8], [0, 1], clamp);
  const cur = beat.kind === 'screen' ? beat : beat.kind === 'hook' ? first : last;
  const before = beat.kind === 'screen' && prev?.kind === 'screen' ? prev : null;
  const rawW = cur?.rawW ?? 1080;
  const rawH = cur?.rawH ?? 2400;

  const textTop = wide ? (stage.h - captionHeight(beat, stage, stage.text.w)) / 2 : stage.text.y;

  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <Backdrop stage={stage} accent={beat.accent} />
      {beat.kind === 'screen' ? <Caption key={i} beat={beat} stage={stage} top={textTop} /> : beat.kind === 'end' ? <EndBrand key={i} beat={beat} stage={stage} social={social} /> : <Brand key={i} beat={beat} stage={stage} />}
      {showPhone && cur ? (
        <div style={{ position: 'absolute', left: stage.phone.x, top: phoneY, width: PHONE_W, height: phoneH(rawW, rawH), transform: `scale(${stage.phone.k})`, transformOrigin: 'top left' }}>
          <PhoneFrame src={null} rawW={rawW} rawH={rawH} top={0} label="">
            {before ? <Screen beat={before} opacity={1} /> : null}
            <Screen beat={cur} opacity={before ? fade : 1} />
          </PhoneFrame>
        </div>
      ) : null}

      {beats.map((b, k) =>
        b.audio ? (
          <Sequence key={`v${k}`} from={b.from + b.voiceAt} durationInFrames={b.voiceFrames + 6} layout="none">
            <Audio src={staticFile(b.audio)} />
          </Sequence>
        ) : null,
      )}
      {sfx.map((s, k) => (
        <Sequence key={`s${k}`} from={s.from} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
