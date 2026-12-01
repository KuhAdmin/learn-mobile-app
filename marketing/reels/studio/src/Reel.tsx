// One Slip Happens reel, driven entirely by the props from pipeline/build.ts.
// Layout: all text lives in one reading zone at the top (a card slot, then a word-pop caption). The podcast set
// (characters, desk, mics, plant) slides down just enough to clear that text and back up when it shrinks.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Actor, rowAt } from './Actor';
import { Countdown } from './Countdown';
import { Cutaway } from './Cutaway';
import { EndCard } from './EndCard';
import { DESK_TOP, SCALE, setOffset, stack } from './layout';
import { Banner, FixCard, WordPop } from './Overlays';
import { BackWall, Desk, Plant } from './Set';
import { cardFor, hasCaption } from './stage';
import type { ReelProps } from './types';

export function Reel(props: ReelProps) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { rows } = props;
  const i = rowAt(rows, f);
  const row = rows[i];
  const card = cardFor(rows, i);
  const layoutOf = (k: number) => stack(cardFor(rows, k), hasCaption(rows[k]));
  const target = (k: number) => setOffset(layoutOf(k).bottom);
  // The set and the caption glide together from the previous row's layout to this row's,
  // so a caption never lands on a head that hasn't moved yet.
  const prev = i > 0 ? i - 1 : 0;
  const move = spring({ frame: f - row.from, fps, config: { damping: 200 }, durationInFrames: 12 });
  const offset = target(prev) + (target(i) - target(prev)) * move;
  const capFrom = hasCaption(rows[prev]) ? layoutOf(prev).captionTop : layoutOf(i).captionTop;
  const captionTop = capFrom + (layoutOf(i).captionTop - capFrom) * move;
  const fixRow = card?.kind === 'fix' ? rows.find((r) => r.fix) : undefined;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BackWall />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${offset}px)` }}>
        <Plant />
        <Actor who="june" rows={rows} x={60} y={DESK_TOP - 450 * SCALE} scale={SCALE} mirror={false} />
        <Actor who="jay" rows={rows} x={1020 - 400 * SCALE} y={DESK_TOP - 450 * SCALE} scale={SCALE} mirror />
        <Desk />
      </div>

      {card?.kind === 'cutaway' && row.cutaway ? (
        <Cutaway cut={row.cutaway} from={row.from} frames={row.frames} emoji={props.emoji} origin={row.who === 'Jay' ? 'right' : 'left'} offset={offset} />
      ) : null}
      {card?.kind === 'banner' ? <Banner text={card.text} from={row.from} /> : null}
      {card?.kind === 'fix' && fixRow ? <FixCard fix={card.fix} from={fixRow.from} /> : null}
      {hasCaption(row) ? <WordPop row={row} top={captionTop} /> : null}
      {row.endCard ? <EndCard from={row.from} /> : null}
      <Countdown end={rows.find((r) => r.endCard)?.from ?? props.total} />

      {rows.map((r, k) =>
        r.audio ? (
          <Sequence key={`v${k}`} from={r.from} durationInFrames={r.frames} layout="none">
            <Audio src={staticFile(r.audio)} />
          </Sequence>
        ) : null,
      )}
      {props.sfx.map((s, k) => (
        <Sequence key={`s${k}`} from={s.from} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
