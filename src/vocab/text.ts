/** Text helpers for vocabulary cards. Pure, so they're unit tested. */

import type { RightWordItem } from './schema';

export interface TextPart {
  text: string;
  /** One of the highlighted words. */
  hit: boolean;
}

/**
 * "The flag is fluttering." + ["fluttering"] → [The flag is ][fluttering][.]. Matching ignores case, prefers
 * the longest word at each position, and only matches whole words ("add" doesn't light up "address").
 */
export function highlightParts(sentence: string, words: readonly string[]): TextPart[] {
  const wanted = [...new Set(words.map((w) => w.trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
  const lower = sentence.toLowerCase();
  const isWordChar = (c: string | undefined) => !!c && /[\p{L}\p{N}'’]/u.test(c);
  const parts: TextPart[] = [];
  let plain = '';
  let i = 0;
  while (i < sentence.length) {
    const hit = isWordChar(sentence[i - 1])
      ? undefined
      : wanted.find((w) => lower.startsWith(w.toLowerCase(), i) && !isWordChar(sentence[i + w.length]));
    if (hit) {
      if (plain) parts.push({ text: plain, hit: false });
      parts.push({ text: sentence.slice(i, i + hit.length), hit: true });
      plain = '';
      i += hit.length;
    } else {
      plain += sentence[i];
      i += 1;
    }
  }
  if (plain) parts.push({ text: plain, hit: false });
  return parts;
}

/**
 * The plain line a right-word card strikes through: the item's own `from`, else its sentence with the precise
 * word swapped for the set's `insteadOf` ("The flag is fluttering." + "moving" → "The flag is moving.").
 * A swapped first word keeps its capital. Undefined when there's nothing to compare with.
 */
export function plainLine(item: Pick<RightWordItem, 'sentence' | 'word' | 'from'>, insteadOf?: string): string | undefined {
  if (item.from) return item.from;
  if (!insteadOf) return undefined;
  const parts = highlightParts(item.sentence, [item.word]);
  if (!parts.some((p) => p.hit)) return undefined;
  return parts
    .map((p, i) => {
      if (!p.hit) return p.text;
      const capital = i === 0 && /^\p{Lu}/u.test(p.text);
      return capital ? insteadOf.charAt(0).toUpperCase() + insteadOf.slice(1) : insteadOf;
    })
    .join('');
}
