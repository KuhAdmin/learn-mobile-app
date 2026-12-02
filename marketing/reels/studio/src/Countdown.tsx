// Stopwatch in the top-right corner: a ring that empties and the seconds left until the payoff (the end card).
// It tells the viewer how long to hold on, which helps average watch time.
import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { INK } from './Character';
import { ringLeft, secondsLeft } from './clock';
import { C, fontFamily } from './theme';

import { CLOCK } from './layout';

export { CLOCK };
const R = 58;
const RING = 2 * Math.PI * R;

export function Countdown({ end }: { end: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (end <= 0) return null;
  const left = secondsLeft(f, end, fps);
  const progress = ringLeft(f, end);
  const sinceTick = (fps - ((end - f) % fps)) % fps; // 0 on the frame the number changes
  const tick = interpolate(sinceTick, [0, 6], [1.14, 1], { extrapolateRight: 'clamp' });
  const hurry = left <= 5;
  const ringColor = hurry ? C.wrong : C.teal;
  const pulse = hurry ? 1 + 0.04 * Math.sin((f / fps) * Math.PI * 4) : 1;
  const appear = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const leave = interpolate(f, [end, end + 8], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', right: CLOCK.right, top: CLOCK.top, width: CLOCK.size, height: CLOCK.size + 18, opacity: Math.min(appear, leave), transform: `scale(${pulse})` }}>
      <svg width={CLOCK.size} height={CLOCK.size + 18} viewBox="-78 -96 156 174" style={{ overflow: 'visible' }}>
        {/* stopwatch crown and side button */}
        <rect x={-14} y={-94} width={28} height={16} rx={5} fill={ringColor} stroke={INK} strokeWidth={5} />
        <rect x={-5} y={-82} width={10} height={10} fill={INK} />
        <rect x={46} y={-70} width={18} height={12} rx={4} transform="rotate(45 55 -64)" fill={ringColor} stroke={INK} strokeWidth={4} />
        <circle r={72} fill={C.white} stroke={INK} strokeWidth={6} />
        <circle r={R} fill="none" stroke={C.divider} strokeWidth={13} />
        <circle
          r={R}
          fill="none"
          stroke={ringColor}
          strokeWidth={13}
          strokeLinecap="round"
          strokeDasharray={RING}
          strokeDashoffset={RING * (1 - progress)}
          transform="rotate(-90)"
        />
        <text
          y={2}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={fontFamily}
          fontWeight={900}
          fontSize={left >= 10 ? 54 : 62}
          fill={hurry ? C.wrong : INK}
          transform={`scale(${tick})`}
        >
          {left}
        </text>
      </svg>
    </div>
  );
}
