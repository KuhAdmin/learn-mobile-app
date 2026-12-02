// The opening cover (pure): episode number + title, fully drawn on frame 0 so the first frame works as the thumbnail.
// It leaves after COVER_FRAMES while the cold open's first line is already playing (no time is added).
import { ZONE_TOP, ZONE_W, lines } from './layout.ts';

export const COVER_FRAMES = 14;

/** "R001" → 1. */
export function episodeOf(id: string): number {
  const m = /^R0*(\d+)$/.exec(id);
  if (!m) throw new Error(`not a reel id: ${id}`);
  return Number(m[1]);
}

export const cover = {
  pill: 66,
  gap: 22,
  pad: 30,
  border: 8,
  squiggle: 26,
  fontSize: (title: string) => (title.length > 18 ? 88 : 104),
  textWidth() {
    return ZONE_W - 2 * 44 - 2 * this.border;
  },
  cardHeight(title: string) {
    const fs = this.fontSize(title);
    return lines(title, fs, this.textWidth()) * fs * 1.05 + this.squiggle + 2 * this.pad + 2 * this.border;
  },
  height(title: string) {
    return this.pill + this.gap + this.cardHeight(title);
  },
  /** Bottom of the cover, for the set to clear. */
  bottom(title: string) {
    return ZONE_TOP + this.height(title);
  },
};
