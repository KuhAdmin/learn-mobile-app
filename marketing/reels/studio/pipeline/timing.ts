// Pure timing maths: lays rows out on the timeline from their audio lengths, and turns audio into mouth levels.

export const FPS = 30;
export const GAP_S = 0.15; // between lines in the same beat
export const BEAT_GAP_S = 0.35; // extra pause when a new beat starts
export const SILENT_S = 1.2; // a row with an action but no line
export const FIX_HOLD_S = 0.8; // extra time to read the fix card
export const CUTAWAY_HOLD_S = 0.5; // extra time on a cutaway gag
export const END_CARD_S = 3.2; // logo, tagline, Play badge and the Follow-us row

export type Slot = { from: number; frames: number; voiceFrames: number };

/**
 * Places rows one after another. `rows[i].seconds` is the audio length (0 for silent rows).
 * Returns frame slots plus the total frame count.
 */
export function layout(rows: { beat: number; seconds: number; hold?: number; endCard?: boolean }[]): { slots: Slot[]; total: number } {
  const slots: Slot[] = [];
  let t = 0;
  rows.forEach((r, i) => {
    if (i > 0) t += r.beat !== rows[i - 1].beat ? BEAT_GAP_S : GAP_S;
    const body = r.endCard ? END_CARD_S : r.seconds > 0 ? r.seconds : SILENT_S;
    const len = body + (r.hold ?? 0);
    const from = Math.round(t * FPS);
    slots.push({ from, frames: Math.max(1, Math.round((t + len) * FPS) - from), voiceFrames: Math.round(r.seconds * FPS) });
    t += len;
  });
  return { slots, total: Math.round(t * FPS) };
}

/** Root-mean-square loudness of the audio under each video frame. */
export function frameRms(samples: Float32Array, sampleRate: number, fps = FPS): number[] {
  const per = sampleRate / fps;
  const n = Math.ceil(samples.length / per);
  const out: number[] = [];
  for (let f = 0; f < n; f++) {
    const a = Math.floor(f * per), b = Math.min(samples.length, Math.floor((f + 1) * per));
    let s = 0;
    for (let i = a; i < b; i++) s += samples[i] * samples[i];
    out.push(b > a ? Math.sqrt(s / (b - a)) : 0);
  }
  return out;
}

/** Mouth openness 0 (closed) … 3 (wide) per frame, relative to the line's own loudest frame. */
export function mouthLevels(rms: number[]): number[] {
  const peak = Math.max(1e-6, ...rms);
  return rms.map((v) => {
    const x = v / peak;
    return x < 0.12 ? 0 : x < 0.35 ? 1 : x < 0.62 ? 2 : 3;
  });
}

/** Seconds of an audio clip. */
export const seconds = (samples: Float32Array, sampleRate: number) => samples.length / sampleRate;
