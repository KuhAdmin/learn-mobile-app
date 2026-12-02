// Pure layout maths for the "one reading zone" design: every piece of text sits in one column at the top, and the
// podcast set slides down just far enough to clear it. Heights are estimated from text length (no DOM measuring),
// so renders stay deterministic and the maths is unit-testable.

export const W = 1080;
export const H = 1920;
export const DESK_TOP = 1080;
export const SCALE = 1.2; // characters' rig scale

/** The reading column: below the platforms' top bar, left of the countdown clock. */
export const ZONE_TOP = 250;
export const ZONE_LEFT = 50;
export const CLOCK = { right: 44, top: 236, size: 156 };
export const ZONE_RIGHT = W - (CLOCK.right + CLOCK.size + 24);
export const ZONE_W = ZONE_RIGHT - ZONE_LEFT;
export const GAP = 24; // card → caption
export const HEAD_CLEAR = 30; // caption/card → top of the heads

/** Top of the characters' heads and their mouths, with the set unshifted. */
export const HEAD_TOP = DESK_TOP - 450 * SCALE + 14 * SCALE;
export const MOUTH_Y = DESK_TOP - 450 * SCALE + 244 * SCALE;
/** Mouths stay above this line: below it, Instagram's caption and buttons cover the frame. */
export const MOUTH_LIMIT = 1500;
export const MAX_OFFSET = MOUTH_LIMIT - MOUTH_Y;

// ---- text metrics (Nunito 900, measured roughly) ----
const CHAR_W = 0.58; // average glyph width in em, mixed case
const CAPS_W = 0.68; // upper case

/** Lines a string wraps to at `fontSize` in a box `width` wide. */
export function lines(text: string, fontSize: number, width: number, caps = false): number {
  const perLine = Math.max(1, Math.floor(width / (fontSize * (caps ? CAPS_W : CHAR_W))));
  let n = 1;
  let len = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (len && len + 1 + w.length > perLine) {
      n++;
      len = w.length;
    } else len += (len ? 1 : 0) + w.length;
  }
  return n;
}

// ---- element sizes ----
export const banner = {
  pad: 26,
  border: 7,
  fontSize: (text: string) => (text.length > 28 ? 62 : 84),
  height(text: string) {
    const fs = this.fontSize(text);
    return lines(text, fs, ZONE_W - 2 * 40 - 2 * this.border) * fs * 1.1 + 2 * this.pad + 2 * this.border;
  },
};

export const fixCard = {
  pad: 30,
  border: 7,
  gap: 18,
  icon: 70,
  ruleSize: 42,
  lineSize: (text: string) => (text.length > 22 ? 48 : 58),
  height(fix: { wrong: string; right: string; rule: string }) {
    const textW = ZONE_W - 2 * 34 - 2 * this.border - this.icon - 20;
    const row = (t: string) => Math.max(this.icon, lines(t, this.lineSize(t), textW) * this.lineSize(t) * 1.1);
    const rule = fix.rule ? 16 + 30 + lines(fix.rule, this.ruleSize, ZONE_W - 2 * 34 - 2 * this.border - 2 * 22) * this.ruleSize * 1.18 + 2 * 18 : 0;
    return 2 * this.pad + 2 * this.border + row(fix.wrong) + this.gap + row(fix.right) + rule;
  },
};

export const CUTAWAY_H = 560;

export const caption = {
  fontSize: 84,
  chip: 46,
  /** Word-pop groups are kept short enough for one line (see chunkLine's max in WordPop). */
  maxChars: 14,
  height() {
    return this.chip + this.fontSize * 1.15;
  },
};

export type Card =
  | { kind: 'banner'; text: string }
  | { kind: 'fix'; fix: { wrong: string; right: string; rule: string } }
  | { kind: 'cutaway' };

export function cardHeight(card: Card | null): number {
  if (!card) return 0;
  if (card.kind === 'banner') return banner.height(card.text);
  if (card.kind === 'fix') return fixCard.height(card.fix);
  return CUTAWAY_H;
}

/** Where the caption goes (top), and where the whole stack ends. */
export function stack(card: Card | null, hasCaption: boolean): { captionTop: number; bottom: number } {
  const c = cardHeight(card);
  const captionTop = ZONE_TOP + (c ? c + GAP : 0);
  return { captionTop, bottom: hasCaption ? captionTop + caption.height() : c ? ZONE_TOP + c : ZONE_TOP };
}

/** How far the set slides down so the heads clear the stack, capped so the mouths stay in the safe area. */
export function setOffset(stackBottom: number): number {
  return Math.min(MAX_OFFSET, Math.max(0, stackBottom + HEAD_CLEAR - HEAD_TOP));
}
