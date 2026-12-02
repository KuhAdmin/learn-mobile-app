import React from 'react';
import { Composition } from 'remotion';
import { FEATURE, FeatureGraphic } from './store/FeatureGraphic';
import { LiveOnPlay, type LiveOnPlayProps } from './announce/LiveOnPlay';

const LIVE: LiveOnPlayProps = { screen: 'announce/01-path.png', rawW: 1080, rawH: 2400, social: [] };
const LiveWide = (p: LiveOnPlayProps) => <LiveOnPlay {...p} wide />;
import { Explainer } from './explainer/Explainer';
import type { ExplainerProps } from './explainer/layout';
import { Reel } from './Reel';
import { StoreShot } from './store/StoreShot';
import { STORE_H, STORE_W, type StoreShotProps } from './store/slides';
import { H, W } from './theme';
import type { ReelProps } from './types';

const EMPTY: ReelProps = { id: 'R000', title: 'Empty', rows: [], sfx: [], total: 30, emoji: {}, cover: { episode: 0, title: 'Empty' }, social: [] };
const SAMPLE_SHOT: StoreShotProps = {
  slide: { raw: '01-path.png', screen: 'Learning path', caption: 'Grammar, made *easy*', sub: 'A clear path from the basics up', accent: 'mint' },
  src: null,
  rawW: 1080,
  rawH: 2400,
};

const NO_BEATS: ExplainerProps = { beats: [], sfx: [], total: 30, social: [] };
const explainerLength = ({ props }: { props: Record<string, unknown> }) => ({ durationInFrames: Math.max(1, (props as unknown as ExplainerProps).total) });
const Tall = (p: ExplainerProps) => <Explainer {...p} />;
const Wide = (p: ExplainerProps) => <Explainer {...p} wide />;

export function Root() {
  return (
    <>
      <Composition
        id="Reel"
        component={Reel as unknown as React.FC<Record<string, unknown>>}
        width={W}
        height={H}
        fps={30}
        durationInFrames={30}
        defaultProps={EMPTY as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props as unknown as ReelProps).total) })}
      />
      <Composition
        id="StoreShot"
        component={StoreShot as unknown as React.FC<Record<string, unknown>>}
        width={STORE_W}
        height={STORE_H}
        fps={30}
        durationInFrames={1}
        defaultProps={SAMPLE_SHOT as unknown as Record<string, unknown>}
      />
      <Composition
        id="StoreShotWide"
        component={StoreShot as unknown as React.FC<Record<string, unknown>>}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={1}
        defaultProps={{ ...SAMPLE_SHOT, wide: true } as unknown as Record<string, unknown>}
      />
      <Composition
        id="Explainer"
        component={Tall as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={30}
        defaultProps={NO_BEATS as unknown as Record<string, unknown>}
        calculateMetadata={explainerLength}
      />
      <Composition
        id="ExplainerWide"
        component={Wide as unknown as React.FC<Record<string, unknown>>}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={30}
        defaultProps={NO_BEATS as unknown as Record<string, unknown>}
        calculateMetadata={explainerLength}
      />
      <Composition id="LiveOnPlay" component={LiveOnPlay as unknown as React.FC<Record<string, unknown>>} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={LIVE as unknown as Record<string, unknown>} />
      <Composition id="LiveOnPlayWide" component={LiveWide as unknown as React.FC<Record<string, unknown>>} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={LIVE as unknown as Record<string, unknown>} />
      <Composition id="FeatureGraphic" component={FeatureGraphic} width={FEATURE.w} height={FEATURE.h} fps={30} durationInFrames={1} />
    </>
  );
}
