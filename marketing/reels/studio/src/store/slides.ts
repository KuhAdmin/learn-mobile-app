// Play Store screenshot slides: types, the canvas layout and the caption rules (pure, unit-tested).
// The slide list itself is marketing/creatives/play-store/slides.json.

export const STORE_W = 1080;
export const STORE_H = 1920;

/** App palette (src/theme/tokens.ts in the app). */
export const P = {
  bg: '#EBF5F7',
  ink: '#111111',
  inkMuted: '#48595C',
  teal: '#2A9D8F',
  mint: '#9FD3C7',
  mintCard: '#DDF0EA',
  salmon: '#F2A08B',
  peach: '#FAD6C9',
  white: '#FFFFFF',
} as const;

export type Accent = 'mint' | 'salmon';

export type Slide = {
  /** File in play-store/raw/: a full-screen emulator capture. */
  raw: string;
  /** What the capture shows (for whoever recaptures it). */
  screen: string;
  /** Learning-outcome headline; *words* are highlighted. */
  caption: string;
  sub: string;
  accent: Accent;
};

export type StoreShotProps = {
  slide: Slide;
  /** staticFile() path of the raw screenshot, or null to draw a placeholder screen. */
  src: string | null;
  /** The raw's size in px, so the frame keeps its aspect ratio. */
  rawW: number;
  rawH: number;
  /** 16:9 landscape layout instead of 9:16. */
  wide?: boolean;
  /** 9:16 phone scale, shared by the whole set (phoneScale); defaults to fitting this slide alone. */
  phoneK?: number;
};

// ---- layout ----
export const MARGIN = 60;
export const TEXT_TOP = 110;
export const CAPTION = { size: 82, lineHeight: 1.1, charW: 0.5 };
export const SUB = { size: 38, lineHeight: 1.25, charW: 0.52, gap: 26 };
export const PHONE = { screenW: 700, bezel: 20, radius: 62, gapAbove: 64 };

/** Clear space kept under the phone, so its bezel and rounded corners are never cut by the frame edge. */
export const BOTTOM_MARGIN = 72;

/** The framed phone's full-size width and height for a raw screenshot of rawW×rawH. */
export function phoneSize(rawW: number, rawH: number): { w: number; h: number } {
  return { w: PHONE.screenW + 2 * PHONE.bezel, h: (PHONE.screenW * rawH) / rawW + 2 * PHONE.bezel };
}

/**
 * 9:16 phone scale: the largest (≤ 1) at which every slide's phone ends BOTTOM_MARGIN above the frame bottom.
 * One value for the whole set, so the phone is the same size on every screenshot.
 */
export function phoneScale(slides: Slide[], rawW: number, rawH: number): number {
  const { h } = phoneSize(rawW, rawH);
  return Math.min(1, ...slides.map((s) => (STORE_H - BOTTOM_MARGIN - layout(s).phoneTop) / h));
}

/** 16:9 (1920×1080) landscape version: the whole phone centred in the left half, caption ranged left on the right. */
export const WIDE_STORE = {
  w: 1920,
  h: 1080,
  /** Clear space above and below the phone; its scale and x follow from it (widePhone). */
  phone: { margin: 60 },
  text: { x: 960, w: 860, captionSize: 100, subSize: 44, gap: 28 },
} as const;

/** 16:9 phone placement: fits the height with `margin` above and below, centred in the left half. */
export function widePhone(rawW: number, rawH: number): { x: number; y: number; k: number } {
  const { w, h } = phoneSize(rawW, rawH);
  const m = WIDE_STORE.phone.margin;
  const k = Math.min(1, (WIDE_STORE.h - 2 * m) / h);
  return { x: (WIDE_STORE.text.x - w * k) / 2, y: m, k };
}

/** Text block height in the landscape layout (caption + sub), used to centre it vertically. */
export function wideTextHeight(slide: Slide): number {
  const t = WIDE_STORE.text;
  return lines(plain(slide.caption), t.captionSize, CAPTION.charW, t.w) * t.captionSize * CAPTION.lineHeight + t.gap + lines(slide.sub, t.subSize, SUB.charW, t.w) * t.subSize * SUB.lineHeight;
}

/** Plain text of a caption (the *highlight* marks removed). */
export const plain = (caption: string) => caption.replace(/\*/g, '');

/** Caption split into plain and highlighted runs. */
export function runs(caption: string): { text: string; hi: boolean }[] {
  return caption.split('*').map((text, i) => ({ text, hi: i % 2 === 1 })).filter((r) => r.text);
}

/** Lines `text` wraps to at `size` px in `width` (rough glyph-width estimate, like the reels' layout.ts). */
export function lines(text: string, size: number, charW: number, width = STORE_W - 2 * MARGIN): number {
  const perLine = Math.max(1, Math.floor(width / (size * charW)));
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

/** Where the text block ends and the phone starts. */
export function layout(slide: Slide) {
  const capH = lines(plain(slide.caption), CAPTION.size, CAPTION.charW) * CAPTION.size * CAPTION.lineHeight;
  const subH = lines(slide.sub, SUB.size, SUB.charW) * SUB.size * SUB.lineHeight;
  const textBottom = TEXT_TOP + capH + SUB.gap + subH;
  return { capH, subH, textBottom, phoneTop: textBottom + PHONE.gapAbove };
}

// ---- caption rules (Google Play: no rankings, prices, awards or calls to download in screenshot text) ----
export const BANNED = /\b(best|#1|number one|top[- ]rated|free|download|install|sale|discount|award|\d+%|\d+ ?days?)\b|#1/i;

export function captionProblems(s: Slide): string[] {
  const out: string[] = [];
  if (lines(plain(s.caption), CAPTION.size, CAPTION.charW) > 2) out.push(`${s.raw}: caption wraps past 2 lines`);
  if (lines(s.sub, SUB.size, SUB.charW) > 2) out.push(`${s.raw}: sub-caption wraps past 2 lines`);
  const t = WIDE_STORE.text;
  if (lines(plain(s.caption), t.captionSize, CAPTION.charW, t.w) > 3) out.push(`${s.raw}: caption wraps past 3 lines in 16:9`);
  if ((s.caption.match(/\*/g) ?? []).length % 2) out.push(`${s.raw}: unbalanced * in caption`);
  for (const t of [s.caption, s.sub]) if (BANNED.test(t)) out.push(`${s.raw}: store-policy word in "${t}"`);
  return out;
}
