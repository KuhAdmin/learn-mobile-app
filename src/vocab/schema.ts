/**
 * Vocabulary sets, downloaded from the CDN (`remote.ts`), not bundled: a new set is published with
 * `npm run vocab:publish -- --upload` and appears without an app release (CLAUDE.md → Vocabulary).
 *
 * Everything here is pure. The data comes from the network or from storage, so it is untrusted: the
 * parsers return null for anything malformed, and skip set kinds this app version doesn't know (an older
 * app simply doesn't list sets of a newer kind). A new kind needs an app release.
 */
import type { Question } from '@/lessons/model';

export const VOCAB_KINDS = ['right_word', 'upgrade', 'dialogue'] as const;
export type VocabKind = (typeof VOCAB_KINDS)[number];

/** Format of `vocab/index.v1.json`. Bump the file name (`index.v2.json`) on an incompatible change. */
export const VOCAB_INDEX_VERSION = 1;

export interface VocabArt {
  /** Path under the CDN base, e.g. `vocab/art/not-moving/flag.1a2b3c4d.webp`. */
  src: string;
  /** width / height */
  aspect: number;
  /** Screen-reader description. */
  label: string;
}

/** "The flag is **fluttering**." — the precise word in a sentence. */
export interface RightWordItem {
  sentence: string;
  /** The word that does the work; appears in `sentence`. */
  word: string;
  /**
   * The plain line shown struck through above it. Optional: by default the app swaps `word` for the set's
   * `insteadOf` ("The flag is moving."); give it when that swap reads badly ("I put salt in the soup.").
   */
  from?: string;
  meaning?: string;
  art?: VocabArt;
}

/** "I am very hungry" → "I am starving". `context` is a line that comes first (a question being answered). */
export interface UpgradeItem {
  from: string;
  to: string;
  why?: string;
  context?: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  /** What learners often say instead; shown struck through, and the wrong option in the check. */
  wrong?: string;
  note?: string;
}

export interface DialogueItem {
  title?: string;
  lines: DialogueLine[];
}

interface SetBase {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  /** Short explanation shown before the items (e.g. when to use "I prefer" vs "I'd prefer"). */
  intro?: string;
  /** Authored check questions; when absent the app builds a check from the items (`quiz.ts`). */
  questions?: Question[];
}

export type VocabSet =
  | (SetBase & { kind: 'right_word'; insteadOf?: string; items: RightWordItem[] })
  | (SetBase & {
      kind: 'upgrade';
      fromLabel?: string;
      toLabel?: string;
      /** Quick Check question when an item has no `context` (default "Which sounds more natural?"). */
      quizPrompt?: string;
      items: UpgradeItem[];
    })
  | (SetBase & { kind: 'dialogue'; items: DialogueItem[] });

export interface VocabIndexEntry {
  id: string;
  title: string;
  subtitle?: string;
  kind: VocabKind;
  icon?: string;
  /** Number of items. */
  count: number;
  /** First 8 hex of the set file's SHA-256; the file lives at `vocab/sets/<id>.<hash>.json`. */
  hash: string;
  /** ISO date the set was first published. */
  added: string;
  /** Id of the Words-tab section it's listed under (`VocabIndex.sections`). */
  section?: string;
}

/** A Words-tab section heading, defined by the content (`content/vocab/_sections.json`). */
export interface VocabSection {
  id: string;
  title: string;
  subtitle?: string;
  /** A MaterialCommunityIcons name. */
  icon?: string;
}

export interface VocabIndex {
  version: typeof VOCAB_INDEX_VERSION;
  /** In display order. Empty from an index published before sections existed. */
  sections: VocabSection[];
  sets: VocabIndexEntry[];
}

/* ───────────── Parsing ───────────── */

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);
const str = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const optStr = (v: unknown) => v === undefined || str(v);
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HASH = /^[0-9a-f]{8}$/;
const ART_SRC = /^vocab\/art\/[a-z0-9-]+\/[A-Za-z0-9._-]+\.webp$/;

const isKind = (v: unknown): v is VocabKind => typeof v === 'string' && (VOCAB_KINDS as readonly string[]).includes(v);

/** Options are shuffled on screen, so text must never point at a position (same rule as lessons). */
export const POSITIONAL =
  /\b(all|none) of the above\b|\b(both|either|neither) [A-D] (and|or|nor) [A-D]\b|\boption [A-D]\b|\(([A-D])\)|\banswer [A-D]\b/i;

function parseArt(v: unknown): VocabArt | undefined | null {
  if (v === undefined) return undefined;
  if (!isObj(v) || typeof v.src !== 'string' || !ART_SRC.test(v.src) || !str(v.label)) return null;
  if (typeof v.aspect !== 'number' || !(v.aspect > 0.1 && v.aspect < 10)) return null;
  return { src: v.src, aspect: v.aspect, label: v.label };
}

const pickStr = <K extends string>(o: Obj, keys: readonly K[]) => {
  const out: Partial<Record<K, string>> = {};
  for (const k of keys) if (str(o[k])) out[k] = (o[k] as string).trim();
  return out;
};

function parseRightWord(v: unknown): RightWordItem | null {
  if (!isObj(v) || !str(v.sentence) || !str(v.word) || !optStr(v.meaning) || !optStr(v.from)) return null;
  if (!v.sentence.toLowerCase().includes(v.word.toLowerCase())) return null;
  if (typeof v.from === 'string' && v.from.trim() === v.sentence.trim()) return null;
  const art = parseArt(v.art);
  if (art === null) return null;
  return { sentence: v.sentence, word: v.word, ...pickStr(v, ['from', 'meaning'] as const), ...(art ? { art } : {}) };
}

function parseUpgrade(v: unknown): UpgradeItem | null {
  if (!isObj(v) || !str(v.from) || !str(v.to) || !optStr(v.why) || !optStr(v.context)) return null;
  if (v.from.trim() === v.to.trim()) return null;
  return { from: v.from, to: v.to, ...pickStr(v, ['why', 'context'] as const) };
}

function parseLine(v: unknown): DialogueLine | null {
  if (!isObj(v) || !str(v.speaker) || !str(v.text) || !optStr(v.wrong) || !optStr(v.note)) return null;
  return { speaker: v.speaker, text: v.text, ...pickStr(v, ['wrong', 'note'] as const) };
}

function parseDialogue(v: unknown): DialogueItem | null {
  if (!isObj(v) || !Array.isArray(v.lines) || v.lines.length < 2 || !optStr(v.title)) return null;
  const lines = v.lines.map(parseLine);
  if (lines.some((l) => !l)) return null;
  return { ...pickStr(v, ['title'] as const), lines: lines as DialogueLine[] };
}

/**
 * Authored check questions from the CDN: the choice and typed types (also used by "Use it" units,
 * `src/skills/schema.ts`). Null for anything malformed or worded by position.
 */
export function parseQuestion(v: unknown): Question | null {
  if (!isObj(v) || !str(v.id) || !str(v.prompt) || !str(v.explanation)) return null;
  const base = { id: v.id, prompt: v.prompt, explanation: v.explanation };
  const texts = [v.prompt, v.explanation];
  let q: Question | null = null;
  if (v.type === 'multiple_choice' && Array.isArray(v.options) && Array.isArray(v.correctIds)) {
    const options = v.options.filter((o): o is { id: string; text: string } => isObj(o) && str(o.id) && str(o.text));
    const ids = new Set(options.map((o) => o.id));
    const correctIds = v.correctIds.filter((c): c is string => typeof c === 'string' && ids.has(c));
    if (options.length >= 2 && options.length === v.options.length && ids.size === options.length && correctIds.length >= 1) {
      q = { ...base, type: 'multiple_choice', options, correctIds };
      texts.push(...options.map((o) => o.text));
    }
  } else if (v.type === 'sentence_correction' && str(v.original) && Array.isArray(v.accepted) && v.accepted.length && v.accepted.every(str)) {
    q = { ...base, type: 'sentence_correction', original: v.original, accepted: v.accepted as string[] };
  } else if (v.type === 'fill_blank' && Array.isArray(v.blanks) && v.blanks.length) {
    const blanks = v.blanks.filter(
      (b): b is { id: string; accepted: string[] } =>
        isObj(b) && str(b.id) && Array.isArray(b.accepted) && b.accepted.length > 0 && b.accepted.every(str),
    );
    if (blanks.length === v.blanks.length && new Set(blanks.map((b) => b.id)).size === blanks.length)
      q = { ...base, type: 'fill_blank', blanks: blanks.map((b) => ({ id: b.id, accepted: [...b.accepted] })) };
  } else if (v.type === 'true_false' && typeof v.correct === 'boolean') {
    q = { ...base, type: 'true_false', correct: v.correct };
  }
  return q && !texts.some((t) => POSITIONAL.test(t)) ? q : null;
}

const ITEM_PARSERS: { [K in VocabKind]: (v: unknown) => unknown } = {
  right_word: parseRightWord,
  upgrade: parseUpgrade,
  dialogue: parseDialogue,
};

/**
 * A downloaded set → `VocabSet`, or null when malformed or of a kind this app doesn't know.
 * One bad item rejects the whole set, so a learner never sees half a set.
 */
export function parseVocabSet(raw: unknown): VocabSet | null {
  if (!isObj(raw) || typeof raw.id !== 'string' || !ID.test(raw.id) || !str(raw.title) || !isKind(raw.kind)) return null;
  if (!optStr(raw.subtitle) || !optStr(raw.icon) || !optStr(raw.intro) || !Array.isArray(raw.items) || !raw.items.length) return null;
  const items = raw.items.map(ITEM_PARSERS[raw.kind]);
  if (items.some((i) => !i)) return null;

  let questions: Question[] | undefined;
  if (raw.questions !== undefined) {
    if (!Array.isArray(raw.questions)) return null;
    const parsed = raw.questions.map(parseQuestion);
    if (parsed.some((q) => !q)) return null;
    questions = parsed as Question[];
    if (new Set(questions.map((q) => q.id)).size !== questions.length) return null;
  }

  const base = {
    id: raw.id,
    title: raw.title,
    ...pickStr(raw, ['subtitle', 'icon', 'intro'] as const),
    ...(questions ? { questions } : {}),
  };
  switch (raw.kind) {
    case 'right_word':
      return { ...base, kind: raw.kind, ...pickStr(raw, ['insteadOf'] as const), items: items as RightWordItem[] };
    case 'upgrade':
      return { ...base, kind: raw.kind, ...pickStr(raw, ['fromLabel', 'toLabel', 'quizPrompt'] as const), items: items as UpgradeItem[] };
    case 'dialogue':
      return { ...base, kind: raw.kind, items: items as DialogueItem[] };
  }
}

function parseEntry(v: unknown): VocabIndexEntry | null {
  if (!isObj(v) || typeof v.id !== 'string' || !ID.test(v.id) || !str(v.title) || !isKind(v.kind)) return null;
  if (typeof v.hash !== 'string' || !HASH.test(v.hash) || !str(v.added) || Number.isNaN(Date.parse(v.added))) return null;
  if (typeof v.count !== 'number' || !Number.isInteger(v.count) || v.count < 1 || !optStr(v.subtitle) || !optStr(v.icon)) return null;
  const section = typeof v.section === 'string' && ID.test(v.section) ? { section: v.section } : {};
  return { id: v.id, title: v.title, kind: v.kind, count: v.count, hash: v.hash, added: v.added, ...pickStr(v, ['subtitle', 'icon'] as const), ...section };
}

function parseSection(v: unknown): VocabSection | null {
  if (!isObj(v) || typeof v.id !== 'string' || !ID.test(v.id) || !str(v.title) || !optStr(v.subtitle) || !optStr(v.icon)) return null;
  return { id: v.id, title: v.title, ...pickStr(v, ['subtitle', 'icon'] as const) };
}

/** Keeps the first of each id. */
function uniqueById<T extends { id: string }>(items: (T | null)[]): T[] {
  const seen = new Set<string>();
  return items.filter((x): x is T => !!x && !seen.has(x.id) && !!seen.add(x.id));
}

/**
 * The downloaded index → `VocabIndex`, or null when it isn't one. Entries of unknown kinds (published for
 * a newer app), malformed entries and malformed sections are dropped, not fatal; a repeated id keeps its first.
 */
export function parseVocabIndex(raw: unknown): VocabIndex | null {
  if (!isObj(raw) || raw.version !== VOCAB_INDEX_VERSION || !Array.isArray(raw.sets)) return null;
  const sections = Array.isArray(raw.sections) ? uniqueById(raw.sections.map(parseSection)) : [];
  return { version: VOCAB_INDEX_VERSION, sections, sets: uniqueById(raw.sets.map(parseEntry)) };
}

/** Number of items a set shows (what the index's `count` says). */
export const itemCount = (set: VocabSet) => set.items.length;
