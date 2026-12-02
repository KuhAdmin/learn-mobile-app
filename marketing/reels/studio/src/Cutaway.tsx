// The "thought-bubble wipe": a bubble grows out of the speaker's head and shows the slip's literal meaning.
import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Character, INK } from './Character';
import { animate, poseOf } from './rig';
import { CUTAWAY_H, HEAD_TOP, ZONE_LEFT, ZONE_TOP, ZONE_W } from './layout';
import { fontFamily } from './theme';
import type { Cutaway as CutawayT } from './types';

// The bubble fills the card slot at the top of the reading zone.
const BOX = { left: ZONE_LEFT, top: ZONE_TOP, width: ZONE_W, height: CUTAWAY_H };

/** `offset` is how far the set has slid down: the thought dots rise from the speaker's head, wherever it is. */
export function Cutaway({ cut, from, frames, emoji, origin, offset }: { cut: CutawayT; from: number; frames: number; emoji: Record<string, string>; origin: 'left' | 'right'; offset: number }) {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  // Wait for the set to slide clear (about 8 frames) before the bubble grows, so it never washes over a head.
  const open = interpolate(f, [8, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const close = interpolate(f, [frames - 9, frames], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const k = Math.min(open, close);
  const ox = origin === 'left' ? 300 : 780;
  const head = HEAD_TOP + offset;
  const bottom = BOX.top + BOX.height;
  // Three dots spaced evenly between the bubble and the head.
  const dotY = (i: number) => head - 20 - ((head - 20 - bottom) * (i + 1)) / 4;
  const r = k * 1400;
  return (
    <>
      {/* trailing thought dots from the speaker */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute', left: ox + (origin === 'left' ? 1 : -1) * i * 22 - (14 + i * 8), top: dotY(i) - (14 + i * 8), width: (14 + i * 8) * 2, height: (14 + i * 8) * 2,
            borderRadius: '50%', background: '#FFFFFF', border: `5px solid ${INK}`, opacity: k,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute', ...BOX, borderRadius: 90, background: cut.bg ?? '#DDF0EA', border: `8px solid ${INK}`, overflow: 'hidden',
          clipPath: `circle(${r}px at ${ox - BOX.left}px ${BOX.height}px)`, boxShadow: '0 14px 0 rgba(42,42,53,0.18)',
        }}
      >
        {cut.items.map((it, i) => {
          const s = spring({ frame: f - 14 - Math.round((it.delay ?? 0) * fps), fps, config: { damping: 11, stiffness: 170 } });
          const size = it.size * BOX.width;
          const bob = it.bob ? Math.sin((f + i * 10) / 6) * 10 : 0;
          const style: React.CSSProperties = {
            position: 'absolute', left: it.x * BOX.width - size / 2, top: it.y * BOX.height - size / 2 + bob, width: size, height: size,
            transform: `scale(${s}) rotate(${it.rotate ?? 0}deg) scaleX(${it.flip ? -1 : 1})`,
          };
          if (it.character) {
            const name = it.pose ?? 'smile';
            return (
              <svg key={i} style={style} viewBox="-60 -40 520 640">
                <Character who={it.character} rig={animate(name, poseOf(name), f, false)} mouthLevel={0} talking={false} blink={false} />
              </svg>
            );
          }
          const file = it.emoji ? emoji[it.emoji] : undefined;
          return file ? <Img key={i} src={staticFile(`emoji/${file}`)} style={style} /> : null;
        })}
        {cut.label ? (
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily, fontSize: 44, fontWeight: 900, color: INK }}>{cut.label}</div>
        ) : null}
      </div>
    </>
  );
}
