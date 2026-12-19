/**
 * "Read aloud": lines up what the speech recogniser heard with the words of the passage, so the screen can
 * highlight each word as it's read and list what was missed or misread. Pure, so it's unit tested.
 *
 * The alignment is an edit distance over words. Extra heard words ("um", a repeated word) cost little and are
 * ignored, a skipped word is `missed`, and a different word in its place is `wrong`. While the learner is still
 * reading, the alignment may end anywhere in the passage, so words not reached yet stay `pending`.
 */

export interface ReadingWord {
  /** As shown, e.g. "o’clock," without the comma: characters [start, end) of the passage. */
  text: string;
  start: number;
  end: number;
  /** Comparison key (`wordKey`). */
  key: string;
}

export type WordStatus = 'read' | 'wrong' | 'missed' | 'pending';

export interface WordResult {
  status: WordStatus;
  /** For `wrong`: what was heard in its place. */
  heard?: string;
  /** Index into the heard words of the word matched or heard in its place. */
  heardIndex?: number;
}

const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu;

const NUMBERS: Record<string, string> = {
  '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven',
  '8': 'eight', '9': 'nine', '10': 'ten', '11': 'eleven', '12': 'twelve', '13': 'thirteen', '14': 'fourteen',
  '15': 'fifteen', '16': 'sixteen', '17': 'seventeen', '18': 'eighteen', '19': 'nineteen', '20': 'twenty',
  '30': 'thirty', '40': 'forty', '50': 'fifty', '60': 'sixty', '70': 'seventy', '80': 'eighty', '90': 'ninety',
  '100': 'hundred', '1st': 'first', '2nd': 'second', '3rd': 'third',
};

/**
 * How two words are compared: lower case, no apostrophes, digits as words, and British and American spellings
 * the same (favourite = favorite, colour = color, organise = organize, centre = center).
 */
export function wordKey(word: string): string {
  let w = word.toLowerCase().replace(/['’ʼ]/g, '');
  w = NUMBERS[w] ?? w;
  return w
    .replace(/our(s|ed|ing|ite|ites|able)?$/, 'or$1')
    .replace(/is(e|ed|es|ing|ation|ations)$/, 'iz$1')
    .replace(/([^aeiou])re(s|d)?$/, '$1er$2');
}

/** The words of a passage, with their positions, so the passage can be shown with its punctuation. */
export function readingWords(text: string): ReadingWord[] {
  return [...text.matchAll(WORD)].map((m) => ({ text: m[0], start: m.index, end: m.index + m[0].length, key: wordKey(m[0]) }));
}

/** The words a recogniser heard, in order. */
export function heardWords(transcript: string): string[] {
  return transcript.match(WORD) ?? [];
}

const MISS = 1;
const EXTRA = 0.6;
const SUB = 1;

/**
 * Lines `heard` up with the passage. With `final`, the whole passage counts (words never reached are missed);
 * otherwise the reading may stop anywhere and the rest is `pending`.
 */
export function alignReading(words: ReadingWord[], heard: string[], { final = false } = {}): WordResult[] {
  const n = words.length;
  const m = heard.length;
  const keys = heard.map(wordKey);
  // dp[i][j]: cost of the first i passage words against the first j heard words.
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = 1; i <= n; i++) dp[i][0] = i * MISS;
  for (let j = 1; j <= m; j++) dp[0][j] = j * EXTRA;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + (words[i - 1].key === keys[j - 1] ? 0 : SUB),
        dp[i - 1][j] + MISS,
        dp[i][j - 1] + EXTRA,
      );

  // Where the reading ends: the whole passage, or (live) the cheapest stopping point, the earliest on a tie.
  let end = n;
  if (!final) {
    end = 0;
    for (let i = 1; i <= n; i++) if (dp[i][m] < dp[end][m]) end = i;
  }

  const out: WordResult[] = words.map(() => ({ status: 'pending' }));
  let i = end;
  let j = m;
  while (i > 0 || j > 0) {
    const here = dp[i][j];
    if (i > 0 && j > 0) {
      const same = words[i - 1].key === keys[j - 1];
      if (here === dp[i - 1][j - 1] + (same ? 0 : SUB)) {
        out[i - 1] = same ? { status: 'read', heardIndex: j - 1 } : { status: 'wrong', heard: heard[j - 1], heardIndex: j - 1 };
        i--;
        j--;
        continue;
      }
    }
    if (i > 0 && here === dp[i - 1][j] + MISS) {
      out[i - 1] = { status: 'missed' };
      i--;
    } else j--;
  }
  return out;
}

/** Index of the next word to read: the one after the last word read (or misread). */
export function readingCursor(results: WordResult[]): number {
  for (let i = results.length - 1; i >= 0; i--) if (results[i].status === 'read' || results[i].status === 'wrong') return i + 1;
  return 0;
}

/** How many words were read right; met when at least 90%. */
export function readingScore(results: WordResult[]): { read: number; total: number; met: boolean } {
  const read = results.filter((r) => r.status === 'read').length;
  return { read, total: results.length, met: results.length > 0 && read / results.length >= 0.9 };
}

/** The words to practise: missed or misread, in passage order, each word once. */
export function practiceWords(words: ReadingWord[], results: WordResult[]): { word: string; heard?: string; heardIndex?: number }[] {
  const seen = new Set<string>();
  const out: { word: string; heard?: string; heardIndex?: number }[] = [];
  results.forEach((r, i) => {
    if (r.status !== 'missed' && r.status !== 'wrong') return;
    const w = words[i];
    if (seen.has(w.key)) return;
    seen.add(w.key);
    out.push({ word: w.text, ...(r.status === 'wrong' ? { heard: r.heard, heardIndex: r.heardIndex } : {}) });
  });
  return out;
}
