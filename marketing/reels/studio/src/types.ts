// Props passed from the build pipeline (pipeline/build.ts) to the Remotion composition. Plain data only.
import type { Social } from './brand/social';

export type JunePose =
  | 'talk' | 'listen' | 'smile' | 'freeze' | 'eyebrow' | 'point' | 'lean-in' | 'double-take' | 'toast' | 'look-around' | 'laugh' | 'shrug' | 'wide';
export type JayPose =
  | 'talk' | 'listen' | 'wave' | 'wide' | 'proud' | 'thumbs-up' | 'peek' | 'double-take' | 'spell' | 'shrug' | 'confused' | 'count';

/** One thing drawn inside a cutaway bubble. Positions and size are fractions of the bubble. */
export type CutawayItem = {
  /** An emoji (drawn from Noto Emoji), or one of our characters. */
  emoji?: string;
  character?: 'june' | 'jay';
  pose?: string;
  x: number;
  y: number;
  size: number;
  rotate?: number;
  flip?: boolean;
  /** Seconds after the cutaway opens before this item pops in. */
  delay?: number;
  /** Gentle idle motion. */
  bob?: boolean;
};

export type Cutaway = {
  /** Background tint of the bubble. */
  bg?: string;
  /** Optional short label under the scene. */
  label?: string;
  items: CutawayItem[];
};

export type RowProps = {
  who: 'June' | 'Jay' | null;
  line: string;
  from: number;
  frames: number;
  voiceFrames: number;
  /** Path under public/ for staticFile(). */
  audio?: string;
  mouth: number[];
  june: JunePose;
  jay: JayPose;
  /** On-screen text shown at the top during this row (hooks, POV lines). */
  banner?: string;
  /** This row lands the fix: shows the ✗ → ✓ card and the rule card. */
  fix?: { wrong: string; right: string; rule: string };
  cutaway?: Cutaway;
  endCard: boolean;
};

export type SfxCue = { src: string; from: number; volume: number };

export type ReelProps = {
  id: string;
  title: string;
  rows: RowProps[];
  sfx: SfxCue[];
  total: number;
  /** Emoji file names available under public/emoji, keyed by the emoji string. */
  emoji: Record<string, string>;
  /** Opening cover (frame 0 = thumbnail): episode number and title. */
  cover: { episode: number; title: string };
  /** "Follow us" accounts for the end card (from .env.social). */
  social: Social[];
};
