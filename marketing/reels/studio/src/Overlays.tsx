// Text in the single reading zone at the top: a card slot (hook banner or the fix card) and a word-pop caption.
// Heights come from layout.ts so the set can slide to clear them exactly.
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { chunkAt, chunkLine } from './captions';
import { INK } from './Character';
import { ZONE_LEFT, ZONE_TOP, ZONE_W, banner, caption, fixCard } from './layout';
import { C, fontFamily } from './theme';
import type { RowProps } from './types';

const pop = (f: number, fps: number, delay = 0) => spring({ frame: f - delay, fps, config: { damping: 13, stiffness: 160 } });

/** Hook / POV text in the card slot. */
export function Banner({ text, from }: { text: string; from: number }) {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const s = pop(f, fps, 2);
  return (
    <div style={{ position: 'absolute', left: ZONE_LEFT, width: ZONE_W, top: ZONE_TOP, height: banner.height(text), display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          transform: `scale(${s}) rotate(${-2 * s}deg)`, background: C.white, border: `${banner.border}px solid ${INK}`, borderRadius: 36,
          padding: `${banner.pad}px 40px`, display: 'flex', alignItems: 'center', fontFamily, fontWeight: 900, fontSize: banner.fontSize(text),
          lineHeight: 1.1, color: INK, textAlign: 'center', boxShadow: '0 12px 0 rgba(42,42,53,0.18)',
        }}
      >
        {text}
      </div>
    </div>
  );
}

/** One card for the fix: ✗ wrong (struck through) → ✓ right, then the rule underneath. */
export function FixCard({ fix, from }: { fix: NonNullable<RowProps['fix']>; from: number }) {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const inCard = pop(f, fps, 0);
  const strike = interpolate(f, [14, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const inRight = pop(f, fps, 27);
  const inRule = pop(f, fps, 44);
  const line = (sym: string, text: string, color: string, struck: number) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontFamily, fontWeight: 900, fontSize: fixCard.lineSize(text), color }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: fixCard.icon, height: fixCard.icon, borderRadius: fixCard.icon / 2, background: color, color: C.white, fontSize: 44, flexShrink: 0 }}>{sym}</span>
      <span style={{ position: 'relative', lineHeight: 1.1 }}>
        {text}
        <span style={{ position: 'absolute', left: -6, top: '52%', height: 9, borderRadius: 5, background: color, width: struck > 0 ? `calc(${struck * 100}% + 12px)` : 0 }} />
      </span>
    </div>
  );
  return (
    <div
      style={{
        position: 'absolute', left: ZONE_LEFT, width: ZONE_W, top: ZONE_TOP, height: fixCard.height(fix), boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: fixCard.gap, padding: `${fixCard.pad}px 34px`,
        background: C.white, border: `${fixCard.border}px solid ${INK}`, borderRadius: 40, boxShadow: '0 12px 0 rgba(42,42,53,0.18)',
        transform: `scale(${inCard})`, transformOrigin: 'top center',
      }}
    >
      {line('✗', fix.wrong, C.wrong, strike)}
      <div style={{ opacity: inRight, transform: `translateY(${(1 - inRight) * 30}px)` }}>{line('✓', fix.right, C.right, 0)}</div>
      {fix.rule ? (
        <div
          style={{
            marginTop: 16 - fixCard.gap, background: C.mintCard, border: `5px solid ${C.teal}`, borderRadius: 24, padding: '18px 22px',
            fontFamily, fontWeight: 900, fontSize: fixCard.ruleSize, lineHeight: 1.18, color: INK, opacity: inRule, transform: `translateY(${(1 - inRule) * 24}px)`,
          }}
        >
          <div style={{ fontSize: 24, letterSpacing: 2, color: C.tealDeep, height: 30 }}>THE RULE</div>
          {fix.rule}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Word-pop captions: a few words at a time, big and bold, each popping in as it's spoken.
 * The newest word takes the speaker's colour; the rest are white. All in one line under the card.
 */
export function WordPop({ row, top }: { row: RowProps; top: number }) {
  const f = useCurrentFrame() - row.from;
  const { fps } = useVideoConfig();
  if (!row.who || !row.line) return null;
  const chunks = chunkLine(row.line, caption.maxChars, 4);
  const progress = row.voiceFrames > 0 ? Math.min(1, f / row.voiceFrames) : 1;
  const chunk = chunks[chunkAt(chunks, progress)];
  const total = chunk.words.reduce((n, w) => n + w.length + 1, 0);
  const span = chunk.end - chunk.start;
  const colour = row.who === 'June' ? C.salmon : C.mint;
  let before = 0;
  const words = chunk.words.map((w) => {
    const at = chunk.start + (before / total) * span;
    before += w.length + 1;
    return { w, at, frame: Math.round(at * row.voiceFrames) };
  });
  const lastShown = words.reduce((k, x, i) => (x.at <= progress + 0.01 ? i : k), 0);
  const chipIn = pop(f, fps);
  return (
    <div style={{ position: 'absolute', left: ZONE_LEFT, width: ZONE_W, top, height: caption.height(), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        style={{
          height: caption.chip - 8, padding: '0 20px', display: 'flex', alignItems: 'center', borderRadius: 999, background: colour, border: `4px solid ${INK}`,
          fontFamily, fontWeight: 900, fontSize: 26, letterSpacing: 2, color: INK, transform: `scale(${chipIn})`, marginBottom: 8,
        }}
      >
        {row.who.toUpperCase()}
      </div>
      <div style={{ fontFamily, fontWeight: 900, fontSize: caption.fontSize, lineHeight: 1.15, textTransform: 'uppercase', whiteSpace: 'nowrap', letterSpacing: 1 }}>
        {words.map((x, i) => {
          const shown = x.at <= progress + 0.01;
          const s = shown ? spring({ frame: f - x.frame, fps, config: { damping: 12, stiffness: 220 } }) : 0;
          const current = i === lastShown && progress < 1;
          return (
            <span
              key={i}
              style={{
                position: 'relative', display: 'inline-block', marginRight: i < words.length - 1 ? '0.28em' : 0,
                transform: `scale(${0.6 + 0.4 * s}) translateY(${(1 - s) * 18}px)`, opacity: shown ? Math.min(1, s * 1.5) : 0,
              }}
            >
              {/* a thick ink stroke behind, the fill on top: a clean outline at any size */}
              <span aria-hidden style={{ position: 'absolute', left: 0, top: 0, color: INK, WebkitTextStroke: `14px ${INK}`, textShadow: '0 9px 0 rgba(42,42,53,0.3)' }}>{x.w}</span>
              <span style={{ position: 'relative', color: current ? colour : C.white }}>{x.w}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
