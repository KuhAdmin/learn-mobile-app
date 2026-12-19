/**
 * Checks an open answer (written, or spoken and turned into text) against its task's requirements, on the
 * device: "use an adjective, an adverb and a preposition". Pure, so it's unit tested.
 *
 * Parts of speech and tenses come from compromise (MIT, offline), the only module that imports it. It's a
 * tagger, not a teacher: it finds what the task asks for and where, so the learner sees which words count.
 * It doesn't correct every mistake.
 */
import nlp from 'compromise/two';

import type { Requirement } from './schema';

/** A highlighted stretch of the answer: characters [start, end), for requirement `req`. */
export interface Span {
  start: number;
  end: number;
  req: number;
}

export interface RequirementResult {
  label: string;
  met: boolean;
  /** The words that met it, in the order they appear. */
  found: string[];
}

export interface CheckResult {
  requirements: RequirementResult[];
  /** Non-overlapping, in order; the first requirement to claim a word keeps it. */
  spans: Span[];
  sentences?: { count: number; min: number; max: number; ok: boolean };
  /** Fewer than 3 words: not an answer yet. */
  tooShort: boolean;
  /** Repeats a sentence of the model answer. */
  copied: boolean;
  allMet: boolean;
}

/** Same-length clean-up, so character positions still point into the original text. */
const plain = (s: string) => s.replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').toLowerCase();
const wordsOf = (s: string) => plain(s).match(/[\p{L}\p{N}']+/gu) ?? [];
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Trims spaces and punctuation off a span, so "fast." highlights as "fast". */
function trimSpan(text: string, start: number, end: number): [number, number] {
  while (start < end && !/[\p{L}\p{N}]/u.test(text[start])) start++;
  while (end > start && !/[\p{L}\p{N}]/u.test(text[end - 1])) end--;
  return [start, end];
}

function patternSpans(text: string, match: string): [number, number][] {
  const out: [number, number][] = [];
  for (const m of nlp(text).match(match).out('offset') as { offset: { start: number; length: number } }[]) {
    const [s, e] = trimSpan(text, m.offset.start, m.offset.start + m.offset.length);
    if (e > s) out.push([s, e]);
  }
  return out;
}

function wordSpans(text: string, words: string[]): [number, number][] {
  const hay = plain(text);
  const out: [number, number][] = [];
  for (const w of words) {
    const re = new RegExp(`(?<![\\p{L}\\p{N}'])${escape(plain(w).trim()).replace(/\s+/g, '\\s+')}(?![\\p{L}\\p{N}'])`, 'gu');
    for (const m of hay.matchAll(re)) out.push([m.index, m.index + m[0].length]);
  }
  return out.sort((a, b) => a[0] - b[0]);
}

/** Number of sentences: the tagger's split, ignoring empty ones. */
export function countSentences(text: string): number {
  if (!wordsOf(text).length) return 0;
  return (nlp(text).document as unknown[][]).filter((s) => s.length).length;
}

/** Whether `answer` repeats a sentence of 6+ words from `model`. */
export function copiesModel(answer: string, model: string): boolean {
  const a = ` ${wordsOf(answer).join(' ')} `;
  return model
    .split(/(?<=[.!?])\s+/)
    .map((s) => wordsOf(s))
    .some((w) => w.length >= 6 && a.includes(` ${w.join(' ')} `));
}

/** One line of feedback: done or missing, and which requirement it's about (for its colour). */
export interface FeedbackRow {
  ok: boolean;
  text: string;
  req?: number;
}

const unique = (words: string[]) => [...new Set(words.map((w) => w.toLowerCase()))];

/**
 * What the learner did and what to fix, one row each: the words that met a requirement, and for a missing one
 * how to add it, with the model answer's own word as an example. `mode` picks "Say" or "Write".
 */
export function advice(result: CheckResult, mode: 'speak' | 'write', model?: CheckResult): FeedbackRow[] {
  const verb = mode === 'speak' ? 'Say' : 'Write';
  const rows: FeedbackRow[] = [];
  if (result.tooShort)
    rows.push({ ok: false, text: mode === 'speak' ? 'We heard only a few words. Say a full sentence.' : 'Write a full sentence first.' });
  else if (result.copied) rows.push({ ok: false, text: `That repeats the model answer. ${verb} it in your own words.` });
  result.requirements.forEach((r, req) => {
    if (r.met) return rows.push({ ok: true, req, text: `Uses ${r.label}: ${unique(r.found).join(', ')}` });
    const example = model?.requirements[req]?.found[0];
    rows.push({
      ok: false,
      req,
      text: example ? `Add ${r.label}, like “${example.toLowerCase()}” in the model answer.` : `Add ${r.label}.`,
    });
  });
  if (result.sentences && !result.tooShort) {
    const { count, min, max, ok } = result.sentences;
    const want = min === max ? `${min}` : `${min}–${max}`;
    rows.push({ ok, text: ok ? `${count} ${count === 1 ? 'sentence' : 'sentences'}` : `${verb} ${want} sentences (you wrote ${count}).` });
  }
  return rows;
}

export function checkAnswer(
  text: string,
  requirements: Requirement[],
  options: { sentences?: [number, number]; model?: string } = {},
): CheckResult {
  const tooShort = wordsOf(text).length < 3;
  const taken: Span[] = [];
  const results = requirements.map((r, req): RequirementResult => {
    const found: string[] = [];
    if (!tooShort) {
      const spans = r.match ? patternSpans(text, r.match) : wordSpans(text, r.words ?? []);
      for (const [start, end] of spans) {
        found.push(text.slice(start, end));
        if (!taken.some((t) => start < t.end && end > t.start)) taken.push({ start, end, req });
      }
    }
    return { label: r.label, met: found.length > 0, found };
  });
  const count = countSentences(text);
  const sentences = options.sentences
    ? { count, min: options.sentences[0], max: options.sentences[1], ok: count >= options.sentences[0] && count <= options.sentences[1] }
    : undefined;
  const copied = !!options.model && !tooShort && copiesModel(text, options.model);
  return {
    requirements: results,
    spans: taken.sort((a, b) => a.start - b.start),
    ...(sentences ? { sentences } : {}),
    tooShort,
    copied,
    allMet: !tooShort && !copied && results.every((r) => r.met) && (sentences?.ok ?? true),
  };
}
