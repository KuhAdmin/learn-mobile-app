/**
 * Vocabulary state saved on the device: the last downloaded index, the sets opened so far (so they work
 * offline), and the learner's progress. Pure, so the rules are unit tested; `vocab-context.tsx` saves it.
 */
import { parseVocabIndex, parseVocabSet, type VocabIndex, type VocabSet } from '@/vocab/schema';

/** How long a downloaded index counts as fresh before the Words tab checks again. */
export const INDEX_MAX_AGE_MS = 5 * 60 * 1000;

export interface SavedIndex {
  index: VocabIndex;
  /** ms since epoch */
  fetchedAt: number;
}

/** Set id → the downloaded set and the hash it was published under. */
export type SavedSets = Record<string, { hash: string; set: VocabSet }>;

export interface VocabProgress {
  /**
   * Sets the learner has already been shown. Anything else in the index is "New". The first visit marks
   * the whole list as known, so a new learner doesn't see every set badged.
   */
  known: string[];
  /** Best Quick Check result per set. */
  best: Record<string, { correct: number; total: number }>;
}

export const EMPTY_PROGRESS: VocabProgress = { known: [], best: {} };

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

export function restoreSavedIndex(raw: unknown): SavedIndex | null {
  if (!isObj(raw) || typeof raw.fetchedAt !== 'number' || !Number.isFinite(raw.fetchedAt)) return null;
  const index = parseVocabIndex(raw.index);
  return index ? { index, fetchedAt: raw.fetchedAt } : null;
}

/** Keeps only valid sets saved under their own id; null when the value isn't a map at all. */
export function restoreSavedSets(raw: unknown): SavedSets | null {
  if (!isObj(raw)) return null;
  const out: SavedSets = {};
  for (const [id, v] of Object.entries(raw)) {
    if (!isObj(v) || typeof v.hash !== 'string' || !/^[0-9a-f]{8}$/.test(v.hash)) continue;
    const set = parseVocabSet(v.set);
    if (set && set.id === id) out[id] = { hash: v.hash, set };
  }
  return out;
}

export function restoreVocabProgress(raw: unknown): VocabProgress | null {
  if (!isObj(raw)) return null;
  const known = Array.isArray(raw.known) ? [...new Set(raw.known.filter((k): k is string => typeof k === 'string'))] : [];
  const best: VocabProgress['best'] = {};
  if (isObj(raw.best))
    for (const [id, r] of Object.entries(raw.best))
      if (isObj(r) && Number.isInteger(r.correct) && Number.isInteger(r.total) && (r.total as number) > 0 && (r.correct as number) >= 0 && (r.correct as number) <= (r.total as number))
        best[id] = { correct: r.correct as number, total: r.total as number };
  return { known, best };
}

export type VocabProgressAction =
  /** The list was shown with these set ids. */
  | { type: 'listed'; ids: string[] }
  /** A set was opened. */
  | { type: 'opened'; id: string }
  | { type: 'scored'; id: string; correct: number; total: number }
  | { type: 'reset' };

export function vocabProgressReducer(state: VocabProgress, action: VocabProgressAction): VocabProgress {
  switch (action.type) {
    case 'listed':
      // First visit: everything listed is known. Later visits leave new sets "New" until opened.
      return state.known.length || !action.ids.length ? state : { ...state, known: [...action.ids] };
    case 'opened':
      return state.known.includes(action.id) ? state : { ...state, known: [...state.known, action.id] };
    case 'scored': {
      const prev = state.best[action.id];
      if (action.total <= 0 || (prev && prev.correct / prev.total >= action.correct / action.total)) return state;
      return { ...state, best: { ...state.best, [action.id]: { correct: action.correct, total: action.total } } };
    }
    case 'reset':
      return EMPTY_PROGRESS;
  }
}

/** Whether the index should be checked again. */
export const indexIsStale = (saved: SavedIndex | null, now: number) => !saved || now - saved.fetchedAt > INDEX_MAX_AGE_MS;

/** Drops saved sets that are no longer in the index (unpublished), so storage doesn't grow forever. */
export function pruneSets(sets: SavedSets, index: VocabIndex): SavedSets {
  const ids = new Set(index.sets.map((s) => s.id));
  const kept = Object.entries(sets).filter(([id]) => ids.has(id));
  return kept.length === Object.keys(sets).length ? sets : Object.fromEntries(kept);
}
