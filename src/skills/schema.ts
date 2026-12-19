/**
 * "Use it" units: a four-skills follow-up to a grammar lesson (read → listen → speak → write), set in the
 * lesson's own context. Downloaded from the CDN (`remote.ts`), not bundled: a unit is published with
 * `npm run skills:publish -- --upload` and appears without an app release (CLAUDE.md → "Use it").
 *
 * Everything here is pure. The data comes from the network or from storage, so it is untrusted: the
 * parsers return null for anything malformed. One bad part rejects the whole unit, so a learner never
 * sees half a unit.
 */
import type { Question } from '@/lessons/model';
import { parseQuestion, POSITIONAL } from '@/vocab/schema';

/** Format of `skills/index.v1.json`. Bump the file name (`index.v2.json`) on an incompatible change. */
export const SKILLS_INDEX_VERSION = 1;

/** Path of a recording under the CDN base: `skills/audio/<16 hex>.mp3` (named by a hash of text and voice). */
export type AudioSrc = string;

export interface ListenLine {
  speaker: string;
  text: string;
  audio?: AudioSrc;
}

/**
 * Something an open answer must contain, checked on the device (`check.ts`). Exactly one of:
 * - `match`: a compromise pattern, e.g. `#Adjective`, `#PastTense`, `(has|have) #PastTense`;
 * - `words`: an exact list of words or phrases, for what a tagger can't judge (connectors, set phrases).
 */
export interface Requirement {
  /** Shown with ✓ or ✗, e.g. "an adjective". */
  label: string;
  match?: string;
  words?: string[];
}

export interface SpeakPrompt {
  /** What to say, e.g. "Tell Maya what you did yesterday." */
  prompt: string;
  /** A model answer, shown and played after the learner has tried. It meets every requirement. */
  model: string;
  /** What the spoken answer must contain (1–4). */
  requirements: Requirement[];
  audio?: AudioSrc;
}

export interface FreeWrite {
  prompt: string;
  /** It meets every requirement. */
  model: string;
  /** What the written answer must contain (1–4). */
  requirements: Requirement[];
  /** Allowed number of sentences, [min, max]. */
  sentences?: [number, number];
}

export interface SkillsUnit {
  /** The lesson's path topic id, e.g. `s1.1.02` (`src/lessons/registry.ts`). */
  id: string;
  title: string;
  /** The scene, e.g. "Maya’s first day at a new school". */
  scene: string;
  read: { title: string; text: string; questions: Question[] };
  listen: { title: string; lines: ListenLine[]; questions: Question[] };
  speak: { prompts: SpeakPrompt[] };
  write: { questions: Question[]; task: FreeWrite };
}

export interface SkillsIndexEntry {
  /** Topic id of the lesson the unit belongs to. */
  id: string;
  title: string;
  /** First 8 hex of the unit file's SHA-256; the file lives at `skills/units/<id>.<hash>.json`. */
  hash: string;
}

export interface SkillsIndex {
  version: typeof SKILLS_INDEX_VERSION;
  units: SkillsIndexEntry[];
}

/* ───────────── Parsing ───────────── */

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);
const str = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
/** Path topic ids, e.g. `s1.1.02`. */
const TOPIC_ID = /^[A-Za-z0-9]+(?:[.-][A-Za-z0-9]+)*$/;
const HASH = /^[0-9a-f]{8}$/;
const AUDIO = /^skills\/audio\/[0-9a-f]{16}\.mp3$/;

/** Shown text must never point at a position either (options are shuffled). */
const clean = (s: string) => !POSITIONAL.test(s);

function parseAudio(v: unknown): AudioSrc | undefined | null {
  if (v === undefined) return undefined;
  return typeof v === 'string' && AUDIO.test(v) ? v : null;
}

function parseQuestions(v: unknown, min: number): Question[] | null {
  if (!Array.isArray(v) || v.length < min) return null;
  const qs = v.map(parseQuestion);
  if (qs.some((q) => !q)) return null;
  const questions = qs as Question[];
  return new Set(questions.map((q) => q.id)).size === questions.length ? questions : null;
}

function parseLine(v: unknown): ListenLine | null {
  if (!isObj(v) || !str(v.speaker) || !str(v.text)) return null;
  const audio = parseAudio(v.audio);
  if (audio === null) return null;
  return { speaker: v.speaker.trim(), text: v.text.trim(), ...(audio ? { audio } : {}) };
}

function parseRequirement(v: unknown): Requirement | null {
  if (!isObj(v) || !str(v.label)) return null;
  const hasMatch = v.match !== undefined;
  const hasWords = v.words !== undefined;
  if (hasMatch === hasWords) return null; // exactly one
  if (hasMatch) return str(v.match) ? { label: v.label.trim(), match: v.match.trim() } : null;
  if (!Array.isArray(v.words) || !v.words.length || !v.words.every(str)) return null;
  return { label: v.label.trim(), words: (v.words as string[]).map((w) => w.trim()) };
}

function parseRequirements(v: unknown): Requirement[] | null {
  if (!Array.isArray(v) || v.length < 1 || v.length > 4) return null;
  const reqs = v.map(parseRequirement);
  return reqs.some((r) => !r) ? null : (reqs as Requirement[]);
}

function parsePrompt(v: unknown): SpeakPrompt | null {
  if (!isObj(v) || !str(v.prompt) || !str(v.model) || !clean(v.prompt)) return null;
  const audio = parseAudio(v.audio);
  const requirements = parseRequirements(v.requirements);
  if (audio === null || !requirements) return null;
  return { prompt: v.prompt.trim(), model: v.model.trim(), requirements, ...(audio ? { audio } : {}) };
}

const sentenceRange = (v: unknown): v is [number, number] =>
  Array.isArray(v) && v.length === 2 && v.every((n) => Number.isInteger(n) && n >= 1 && n <= 10) && v[0] <= v[1];

function parseFreeWrite(v: unknown): FreeWrite | null {
  if (!isObj(v) || !str(v.prompt) || !str(v.model)) return null;
  const requirements = parseRequirements(v.requirements);
  if (!requirements || (v.sentences !== undefined && !sentenceRange(v.sentences))) return null;
  return {
    prompt: v.prompt.trim(),
    model: v.model.trim(),
    requirements,
    ...(v.sentences !== undefined ? { sentences: [v.sentences[0], v.sentences[1]] as [number, number] } : {}),
  };
}

/** A downloaded unit → `SkillsUnit`, or null when any part is malformed. */
export function parseSkillsUnit(raw: unknown): SkillsUnit | null {
  if (!isObj(raw) || typeof raw.id !== 'string' || !TOPIC_ID.test(raw.id) || !str(raw.title) || !str(raw.scene)) return null;
  const { read, listen, speak, write } = raw;
  if (!isObj(read) || !isObj(listen) || !isObj(speak) || !isObj(write)) return null;

  if (!str(read.title) || !str(read.text)) return null;
  const readQs = parseQuestions(read.questions, 1);

  if (!str(listen.title) || !Array.isArray(listen.lines) || listen.lines.length < 2) return null;
  const lines = listen.lines.map(parseLine);
  const listenQs = parseQuestions(listen.questions, 1);

  if (!Array.isArray(speak.prompts) || !speak.prompts.length) return null;
  const prompts = speak.prompts.map(parsePrompt);

  const writeQs = parseQuestions(write.questions, 0);
  const task = parseFreeWrite(write.task);

  if (!readQs || !listenQs || !writeQs || !task || lines.some((l) => !l) || prompts.some((p) => !p)) return null;
  // Every question is asked once: ids are unique across the whole unit.
  const all = [...readQs, ...listenQs, ...writeQs];
  if (new Set(all.map((q) => q.id)).size !== all.length) return null;

  return {
    id: raw.id,
    title: raw.title.trim(),
    scene: raw.scene.trim(),
    read: { title: read.title.trim(), text: read.text.trim(), questions: readQs },
    listen: { title: listen.title.trim(), lines: lines as ListenLine[], questions: listenQs },
    speak: { prompts: prompts as SpeakPrompt[] },
    write: { questions: writeQs, task },
  };
}

function parseEntry(v: unknown): SkillsIndexEntry | null {
  if (!isObj(v) || typeof v.id !== 'string' || !TOPIC_ID.test(v.id) || !str(v.title)) return null;
  if (typeof v.hash !== 'string' || !HASH.test(v.hash)) return null;
  return { id: v.id, title: v.title, hash: v.hash };
}

/** The downloaded index → `SkillsIndex`, or null. Malformed entries are dropped; a repeated id keeps its first. */
export function parseSkillsIndex(raw: unknown): SkillsIndex | null {
  if (!isObj(raw) || raw.version !== SKILLS_INDEX_VERSION || !Array.isArray(raw.units)) return null;
  const seen = new Set<string>();
  const units = raw.units
    .map(parseEntry)
    .filter((e): e is SkillsIndexEntry => !!e && !seen.has(e.id) && !!seen.add(e.id));
  return { version: SKILLS_INDEX_VERSION, units };
}

/** The questions the unit grades (read, listen and controlled writing), in the order they're asked. */
export const gradedQuestions = (unit: SkillsUnit): Question[] => [
  ...unit.read.questions,
  ...unit.listen.questions,
  ...unit.write.questions,
];

/** Every recording in a unit, in the order it's played. */
export function unitAudio(unit: SkillsUnit): AudioSrc[] {
  const out: AudioSrc[] = [];
  for (const l of unit.listen.lines) if (l.audio) out.push(l.audio);
  for (const p of unit.speak.prompts) if (p.audio) out.push(p.audio);
  return out;
}
