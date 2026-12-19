/**
 * "Use it" state saved on the device: the last downloaded index, the units opened so far (so they work
 * offline, apart from audio), and the learner's results. Pure, so the rules are unit tested;
 * `skills-context.tsx` saves it. Recordings of the learner's voice are never saved.
 */
import { parseSkillsIndex, parseSkillsUnit, type SkillsIndex, type SkillsUnit } from '@/skills/schema';

/** How long a downloaded index counts as fresh before the app checks again. */
export const SKILLS_INDEX_MAX_AGE_MS = 5 * 60 * 1000;

export interface SavedSkillsIndex {
  index: SkillsIndex;
  /** ms since epoch */
  fetchedAt: number;
}

/** Topic id → the downloaded unit and the hash it was published under. */
export type SavedUnits = Record<string, { hash: string; unit: SkillsUnit }>;

export interface UnitResult {
  /** Best score over the graded questions (read, listen, controlled writing). */
  correct: number;
  total: number;
  /** ISO date the unit was first finished. */
  finishedAt: string;
}

/** Topic id → result, for units finished at least once. */
export type SkillsProgress = Record<string, UnitResult>;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const HASH = /^[0-9a-f]{8}$/;

export function restoreSavedSkillsIndex(raw: unknown): SavedSkillsIndex | null {
  if (!isObj(raw) || typeof raw.fetchedAt !== 'number' || !Number.isFinite(raw.fetchedAt)) return null;
  const index = parseSkillsIndex(raw.index);
  return index ? { index, fetchedAt: raw.fetchedAt } : null;
}

/** Keeps only valid units saved under their own id; null when the value isn't a map at all. */
export function restoreSavedUnits(raw: unknown): SavedUnits | null {
  if (!isObj(raw)) return null;
  const out: SavedUnits = {};
  for (const [id, v] of Object.entries(raw)) {
    if (!isObj(v) || typeof v.hash !== 'string' || !HASH.test(v.hash)) continue;
    const unit = parseSkillsUnit(v.unit);
    if (unit && unit.id === id) out[id] = { hash: v.hash, unit };
  }
  return out;
}

const validResult = (r: unknown): r is UnitResult =>
  isObj(r) &&
  Number.isInteger(r.correct) &&
  Number.isInteger(r.total) &&
  (r.correct as number) >= 0 &&
  (r.total as number) >= 0 &&
  (r.correct as number) <= (r.total as number) &&
  typeof r.finishedAt === 'string' &&
  !Number.isNaN(Date.parse(r.finishedAt));

/** Keeps the valid results; null when the value isn't a map at all. */
export function restoreSkillsProgress(raw: unknown): SkillsProgress | null {
  if (!isObj(raw)) return null;
  const out: SkillsProgress = {};
  for (const [id, r] of Object.entries(raw))
    if (validResult(r)) out[id] = { correct: r.correct, total: r.total, finishedAt: r.finishedAt };
  return out;
}

export type SkillsProgressAction =
  | { type: 'finished'; id: string; correct: number; total: number; at: string }
  | { type: 'reset' };

/** A finished unit keeps its first finish date and its best score. */
export function skillsProgressReducer(state: SkillsProgress, action: SkillsProgressAction): SkillsProgress {
  switch (action.type) {
    case 'finished': {
      if (action.total < 0 || action.correct < 0 || action.correct > action.total) return state;
      const prev = state[action.id];
      if (!prev) return { ...state, [action.id]: { correct: action.correct, total: action.total, finishedAt: action.at } };
      const better = action.total > 0 && (prev.total === 0 || action.correct / action.total > prev.correct / prev.total);
      return better ? { ...state, [action.id]: { ...prev, correct: action.correct, total: action.total } } : state;
    }
    case 'reset':
      return {};
  }
}

export const skillsIndexIsStale = (saved: SavedSkillsIndex | null, now: number) =>
  !saved || now - saved.fetchedAt > SKILLS_INDEX_MAX_AGE_MS;

/** Drops saved units that are no longer published, so storage doesn't grow forever. */
export function pruneUnits(units: SavedUnits, index: SkillsIndex): SavedUnits {
  const ids = new Set(index.units.map((u) => u.id));
  const kept = Object.entries(units).filter(([id]) => ids.has(id));
  return kept.length === Object.keys(units).length ? units : Object.fromEntries(kept);
}
