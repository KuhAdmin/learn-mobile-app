// One Slip Happens reel, driven entirely by the props from pipeline/build.ts.
// Layout: all text lives in one reading zone at the top (a card slot, then a word-pop caption). The podcast set
// (characters, desk, mics, plant) slides down just enough to clear that text and back up when it shrinks.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Actor, rowAt } from './Actor';
import { Countdown } from './Countdown';
import { Cover } from './Cover';
import { COVER_FRAMES, cover } from './coverLayout';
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
  const rowOffset = target(prev) + (target(i) - target(prev)) * move;
  // Frame 0 is the cover (episode + title): the set starts low enough to clear it, then glides to row 0's place.
  const coverTitle = props.cover?.title;
  const coverGone = spring({ frame: f - (COVER_FRAMES - 5), fps, config: { damping: 200 }, durationInFrames: 12 });
  const offset = coverTitle ? rowOffset + (setOffset(cover.bottom(coverTitle)) - rowOffset) * (1 - coverGone) : rowOffset;
  // Row 0's own banner/cutaway and caption wait until the cover has left.
  const start = (k: number) => (coverTitle && k === 0 ? Math.max(rows[0].from, COVER_FRAMES - 4) : rows[k].from);
  const covered = !!coverTitle && f < COVER_FRAMES;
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
        <Cutaway cut={row.cutaway} from={start(i)} frames={row.frames - (start(i) - row.from)} emoji={props.emoji} origin={row.who === 'Jay' ? 'right' : 'left'} offset={offset} />
      ) : null}
      {card?.kind === 'banner' ? <Banner text={card.text} from={start(i)} /> : null}
      {card?.kind === 'fix' && fixRow ? <FixCard fix={card.fix} from={fixRow.from} /> : null}
      {hasCaption(row) && !covered ? <WordPop row={row} top={captionTop} /> : null}
      {coverTitle ? <Cover episode={props.cover.episode} title={coverTitle} /> : null}
      {row.endCard ? <EndCard from={row.from} social={props.social ?? []} /> : null}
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
