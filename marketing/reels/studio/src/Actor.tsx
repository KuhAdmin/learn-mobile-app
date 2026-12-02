// Places June or Jay in the scene and works out their pose, mouth and blinks for the current frame.
import React from 'react';
import { random, useCurrentFrame } from 'remotion';
import { Character } from './Character';
import { animate, blend, poseOf } from './rig';
import type { RowProps } from './types';

const TRANSITION = 8;

/** Index of the row playing at frame f (the last row that has started). */
export function rowAt(rows: RowProps[], f: number): number {
  let i = 0;
  for (let k = 0; k < rows.length; k++) if (rows[k].from <= f) i = k;
  return i;
}

function blinkAt(seed: string, f: number): boolean {
  // A blink (4 frames) roughly every 2.5–4.5 s, deterministic per character.
  const period = 75 + Math.floor(random(seed) * 60);
  const phase = (f + Math.floor(random(seed + 'p') * period)) % period;
  return phase < 4;
}

export function Actor({ who, rows, x, y, scale, mirror }: { who: 'june' | 'jay'; rows: RowProps[]; x: number; y: number; scale: number; mirror: boolean }) {
  const f = useCurrentFrame();
  const i = rowAt(rows, f);
  const row = rows[i];
  const poseName = (who === 'june' ? row.june : row.jay) as string;
  const prevName = i > 0 ? ((who === 'june' ? rows[i - 1].june : rows[i - 1].jay) as string) : poseName;
  const since = f - row.from;
  const t = Math.min(1, since / TRANSITION);
  const ease = t * t * (3 - 2 * t);
  const prevSince = i > 0 ? f - rows[i - 1].from : since;
  const from = animate(prevName, poseOf(prevName), prevSince, false);
  const to = animate(poseName, poseOf(poseName), since, false);
  let rig = blend(from, to, ease);

  const speaking = row.who?.toLowerCase() === who && since < row.voiceFrames;
  const level = speaking ? (row.mouth[since] ?? 0) : 0;
  if (speaking) {
    rig = animate('talk-bob', rig, since, true);
    // Eyes stay open while talking: happy arcs and closed lids read as asleep when the mouth moves.
    if (rig.eyes === 'happy' || rig.eyes === 'closed') rig = { ...rig, eyes: 'dot' };
  }
  return (
    <svg
      viewBox="-140 -40 680 640"
      width={680 * scale}
      height={640 * scale}
      style={{ position: 'absolute', left: x - 140 * scale, top: y - 40 * scale, overflow: 'visible' }}
    >
      <g transform={mirror ? 'translate(400 0) scale(-1 1)' : undefined}>
        <Character who={who} rig={rig} mouthLevel={level} talking={speaking} blink={blinkAt(who, f)} />
      </g>
    </svg>
  );
}
