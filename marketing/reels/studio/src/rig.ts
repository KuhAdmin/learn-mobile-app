// Pose rig shared by June and Jay. Each character is drawn facing right (towards the partner) in a 400×560 box;
// Jay is mirrored. Arm angles are absolute degrees: 0 hangs straight down, 90 points outward, 180 points up.
// Negative angles swing in across the body. "near" is the arm on the partner's side, "far" the other.
import { interpolate } from 'remotion';

/** 'mug' holds June's mug; 'wrap' is a second hand cupping it from the other side. */
export type Hand = 'fist' | 'open' | 'thumb' | 'point' | 'mug' | 'wrap' | 'count';
export type Eyes = 'dot' | 'wide' | 'happy' | 'closed' | 'squint';
export type Expr = 'smile' | 'grin' | 'o' | 'flat' | 'frown' | 'talk';

export type Arm = { a1: number; a2: number; hand: Hand };
export type Rig = {
  headTilt: number;
  headX: number;
  headY: number;
  bodyX: number;
  bodyY: number;
  lean: number;
  browL: number; // far brow raise in px
  browR: number; // near brow raise in px
  browAngle: number; // + = worried/raised inner end
  look: number; // pupil offset -1 (away) … 1 (towards partner)
  lookY: number;
  eyes: Eyes;
  expr: Expr;
  near: Arm;
  far: Arm;
};

const desk = (hand: Hand = 'fist'): Arm => ({ a1: 18, a2: -72, hand });

export const BASE: Rig = {
  headTilt: 0, headX: 0, headY: 0, bodyX: 0, bodyY: 0, lean: 0,
  browL: 0, browR: 0, browAngle: 0, look: 0.6, lookY: 0,
  eyes: 'dot', expr: 'smile', near: desk(), far: desk(),
};

/** Static target for each pose. Motion over time (waves, shakes) is added in `animate`. */
export const POSES: Record<string, Partial<Rig>> = {
  talk: {},
  listen: { look: 0.9, headTilt: 3 },
  smile: { expr: 'grin', eyes: 'happy', headTilt: 4 },
  freeze: { eyes: 'wide', expr: 'flat', browL: 10, browR: 10, look: 1, far: { a1: -25, a2: -165, hand: 'mug' }, near: { a1: -30, a2: -154, hand: 'wrap' }, headTilt: -4 },
  eyebrow: { browR: 16, browL: -3, browAngle: -6, expr: 'flat', headTilt: -6, look: 1 },
  point: { near: { a1: 72, a2: 86, hand: 'point' }, browR: 6, expr: 'o' },
  'lean-in': { lean: 1, bodyX: 26, headY: 10, headTilt: 5, near: { a1: 28, a2: -40, hand: 'open' }, look: 0, lookY: 0.2 },
  'double-take': { eyes: 'wide', browL: 12, browR: 12, expr: 'o' },
  toast: { far: { a1: 25, a2: 172, hand: 'mug' }, expr: 'grin', eyes: 'happy' },
  'look-around': { browR: 8, expr: 'flat' },
  laugh: { eyes: 'happy', expr: 'grin', headTilt: -6 },
  // Arms spread wide ("huge!"): the outer arm flung out, the inner hand stays on the desk so it never crosses to the partner.
  wide: { far: { a1: 40, a2: 160, hand: 'open' }, near: { a1: 18, a2: -40, hand: 'open' }, expr: 'grin', headTilt: -6, headY: -4 },
  shrug: { near: { a1: 40, a2: 100, hand: 'open' }, far: { a1: 40, a2: 100, hand: 'open' }, browL: 8, browR: 8, expr: 'flat' },
  wave: { far: { a1: 55, a2: 160, hand: 'open' }, expr: 'grin', eyes: 'happy', look: 0 },
  proud: { headTilt: -8, headY: -6, bodyY: -6, eyes: 'happy', expr: 'grin', far: { a1: 35, a2: -95, hand: 'fist' }, near: { a1: 35, a2: -95, hand: 'fist' } },
  'thumbs-up': { near: { a1: 32, a2: 168, hand: 'thumb' }, expr: 'grin', eyes: 'happy', look: 0 },
  peek: { bodyY: 150, headTilt: 18, eyes: 'wide', expr: 'o', look: 0.4, lookY: 1, browL: 8, browR: 8 },
  spell: { eyes: 'closed', headTilt: -4, near: { a1: 22, a2: -110, hand: 'open' }, far: { a1: 22, a2: -110, hand: 'open' }, browL: 4, browR: 4 },
  confused: { headTilt: 10, browL: 10, browR: -2, browAngle: 8, expr: 'frown', look: 0.3 },
  count: { far: { a1: 30, a2: 150, hand: 'count' }, expr: 'grin', look: 0.2 },
};

export const poseOf = (name: string): Rig => ({ ...BASE, ...(POSES[name] ?? {}) });

const NUM: (keyof Rig)[] = ['headTilt', 'headX', 'headY', 'bodyX', 'bodyY', 'lean', 'browL', 'browR', 'browAngle', 'look', 'lookY'];

/** Blends rig a → b by t (0…1). Discrete parts switch halfway. */
export function blend(a: Rig, b: Rig, t: number): Rig {
  const out = { ...(t < 0.5 ? a : b) } as Rig;
  for (const k of NUM) (out[k] as number) = (a[k] as number) + ((b[k] as number) - (a[k] as number)) * t;
  for (const side of ['near', 'far'] as const) {
    out[side] = {
      a1: a[side].a1 + (b[side].a1 - a[side].a1) * t,
      a2: a[side].a2 + (b[side].a2 - a[side].a2) * t,
      hand: (t < 0.5 ? a : b)[side].hand,
    };
  }
  return out;
}

/** Adds motion for animated poses. `f` is frames since the pose began. */
export function animate(name: string, rig: Rig, f: number, talking: boolean): Rig {
  const r = { ...rig, near: { ...rig.near }, far: { ...rig.far } };
  // Breathing, and a little head bob while talking.
  if (name !== 'freeze') {
    if (name !== 'talk-bob') r.bodyY += Math.sin(f / 22) * 3;
    if (talking) {
      r.headTilt += Math.sin(f / 7) * 2.2;
      r.headY += Math.abs(Math.sin(f / 5)) * -3;
    }
  }
  switch (name) {
    case 'wave':
      r.far.a2 += Math.sin(f / 3.2) * 18;
      break;
    case 'look-around': {
      const s = Math.sin(f / 14);
      r.headTilt += s * 10;
      r.look = s;
      r.headX += s * 8;
      break;
    }
    case 'double-take': {
      const k = interpolate(f, [0, 4, 8, 12, 18], [0, -1, 1, -0.6, 0], { extrapolateRight: 'clamp' });
      r.headX += k * 22;
      r.headTilt += k * 10;
      break;
    }
    case 'laugh':
      r.headY += Math.sin(f / 2.5) * 4;
      r.bodyY += Math.sin(f / 2.5) * 3;
      break;
    case 'count':
      r.far.a2 += Math.sin(f / 9) * 8;
      break;
    case 'peek':
      // Sink behind the desk, hold, then rise slightly as if looking under it.
      r.bodyY = interpolate(f, [0, 10], [0, rig.bodyY], { extrapolateRight: 'clamp' });
      break;
    case 'spell':
      r.headTilt += Math.sin(f / 16) * 3;
      break;
    case 'freeze':
      r.headX += Math.sin(f * 1.7) * 0.8; // a tiny tremble
      break;
  }
  return r;
}
