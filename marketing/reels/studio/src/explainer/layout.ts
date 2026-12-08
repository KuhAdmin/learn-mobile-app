// Explainer video: types, the timeline and the geometry for both aspect ratios (pure, unit-tested).
import type { Social } from '../brand/social.ts';
import { BOTTOM_MARGIN, CAPTION, PHONE, SUB, phoneSize, type Accent } from '../store/slides.ts';

export const FPS = 30;

export type Focus = { x: number; y: number; scale: number };
export type Tap = { x: number; y: number; /** fraction of the beat when the finger lands */ at: number };

export type BeatProps = {
  kind: 'hook' | 'screen' | 'end';
  from: number;
  frames: number;
  /** When the voice starts, relative to `from`. */
  voiceAt: number;
  voiceFrames: number;
  caption: string;
  sub: string;
  accent: Accent;
  audio: string | null;
  /** Screen beats only. */
  src?: string;
  rawW?: number;
  rawH?: number;
  focus?: Focus;
  tap?: Tap;
};

export type ExplainerProps = { beats: BeatProps[]; sfx: { src: string; from: number; volume: number }[]; total: number; social: Social[] };

// ---- timeline ----
export const LEAD_S = 0.3; // the screen changes, then the voice starts
export const HOLD_S = 0.45; // after the line ends, before the next beat
export const MIN_S = { hook: 2.6, screen: 2.4, end: 4.2 } as const; // the end card also carries the Play badge and Follow-us row

/** Lays beats end to end from their voice lengths (seconds). */
export function timeline(beats: { kind: BeatProps['kind']; seconds: number }[]) {
  let t = 0;
  const slots = beats.map((b) => {
    const len = Math.max(MIN_S[b.kind], LEAD_S + b.seconds + HOLD_S);
    const from = Math.round(t * FPS);
    t += len;
    return { from, frames: Math.round(t * FPS) - from, voiceAt: Math.round(LEAD_S * FPS), voiceFrames: Math.round(b.seconds * FPS) };
  });
  return { slots, total: Math.round(t * FPS) };
}

/** Index of the beat playing at frame f. */
export function beatAt(beats: { from: number }[], f: number): number {
  let i = 0;
  while (i + 1 < beats.length && beats[i + 1].from <= f) i++;
  return i;
}

// ---- stage geometry ----
/** The phone is drawn at its native size (PhoneFrame) and scaled into place. */
export const PHONE_W = PHONE.screenW + 2 * PHONE.bezel;
export const phoneH = (rawW: number, rawH: number) => (PHONE.screenW * rawH) / rawW + 2 * PHONE.bezel;

export type Stage = {
  w: number;
  h: number;
  /** phone's top-left and scale */
  phone: { x: number; y: number; k: number };
  /** caption block */
  text: { x: number; y: number; w: number; align: 'center' | 'left'; captionSize: number; subSize: number };
};

/** 9:16 phone scale: the whole phone (1080×2400 screens) ends BOTTOM_MARGIN above the frame bottom. */
const TALL_K = Math.min(1, (1920 - BOTTOM_MARGIN - 440) / phoneSize(1080, 2400).h);

/** 9:16: caption on top, phone below (the store-screenshot composition, phone fixed so it never jumps). */
export const TALL: Stage = {
  w: 1080,
  h: 1920,
  phone: { x: (1080 - PHONE_W * TALL_K) / 2, y: 440, k: TALL_K },
  text: { x: 60, y: 110, w: 960, align: 'center', captionSize: CAPTION.size, subSize: SUB.size },
};

/** 16:9: phone on the left, caption ranged left on the right. */
export const WIDE: Stage = {
  w: 1920,
  h: 1080,
  phone: { x: 330, y: 36, k: 0.64 },
  text: { x: 950, y: 360, w: 860, align: 'left', captionSize: 96, subSize: 42 },
};

const ease = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 3);

/**
 * Ken Burns view at progress p (0..1) through a beat: zooms toward the focus scale while panning the focus point
 * toward the screen centre. Returns a transform for the screenshot (screen px, origin top-left), clamped so the
 * image always covers the screen.
 */
export function view(focus: Focus | undefined, p: number, rawW: number, rawH: number): { z: number; tx: number; ty: number } {
  const W = PHONE.screenW;
  const H = (W * rawH) / rawW;
  if (!focus) return { z: 1, tx: 0, ty: 0 };
  const e = ease(p);
  const z = 1 + (focus.scale - 1) * e;
  const k = W / rawW;
  const fx = focus.x * k;
  const fy = focus.y * k;
  const clamp = (t: number, size: number) => Math.min(0, Math.max(size - size * z, t));
  return { z, tx: clamp(fx + (W / 2 - fx) * e - fx * z, W), ty: clamp(fy + (H / 2 - fy) * e - fy * z, H) };
}

/** Where a raw-pixel point shows on the phone screen under a view. */
export function screenPoint(pt: { x: number; y: number }, v: { z: number; tx: number; ty: number }, rawW: number) {
  const k = PHONE.screenW / rawW;
  return { x: pt.x * k * v.z + v.tx, y: pt.y * k * v.z + v.ty };
}
