/**
 * Vocabulary sets from the CDN, kept on the device (see `vocab-model.ts` for the saved shapes).
 *
 * The Words tab shows the saved index at once and checks the CDN for a newer one in the background
 * (`refresh`). A set is downloaded the first time it's opened and kept, so it opens offline afterwards.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { fetchVocabIndex, fetchVocabSet, prefetchVocabArt } from '@/vocab/remote';
import type { VocabIndexEntry, VocabSection, VocabSet } from '@/vocab/schema';

import { readJSON, STORAGE_KEYS, usePersistedReducer, writeJSON } from './storage';
import {
  EMPTY_PROGRESS,
  indexIsStale,
  pruneSets,
  restoreSavedIndex,
  restoreSavedSets,
  restoreVocabProgress,
  vocabProgressReducer,
  type SavedIndex,
  type SavedSets,
  type VocabProgress,
} from './vocab-model';

export type IndexStatus = 'idle' | 'loading' | 'offline';

interface VocabContextValue {
  /** Sets in the order they're published; empty until the first successful download. */
  entries: VocabIndexEntry[];
  /** Words-tab sections from the CDN, in display order (empty from an index published before sections). */
  sections: VocabSection[];
  /** Whether the last check of the CDN is running or failed. */
  status: IndexStatus;
  /** Ids of sets saved for offline use (any version). */
  saved: ReadonlySet<string>;
  progress: VocabProgress;
  /** Checks the CDN for a newer list, unless the saved one is only a few minutes old (or `force`). */
  refresh: (force?: boolean) => void;
  /** The set, from the device or else the CDN; null when it can't be had (offline and never opened). */
  loadSet: (id: string) => Promise<VocabSet | null>;
  markListed: (ids: string[]) => void;
  markOpened: (id: string) => void;
  recordScore: (id: string, correct: number, total: number) => void;
  resetVocab: () => void;
}

const VocabContext = createContext<VocabContextValue | null>(null);

function usePersistedState<T>(key: string, restore: (raw: unknown) => T | null, initial: T) {
  const [value, setValue] = useState<T>(() => restore(readJSON(key)) ?? initial);
  useEffect(() => writeJSON(key, value), [key, value]);
  return [value, setValue] as const;
}

export function VocabProvider({ children }: { children: ReactNode }) {
  const [savedIndex, setSavedIndex] = usePersistedState<SavedIndex | null>(STORAGE_KEYS.vocabIndex, restoreSavedIndex, null);
  const [sets, setSets] = usePersistedState<SavedSets>(STORAGE_KEYS.vocabSets, restoreSavedSets, {});
  const [progress, dispatch] = usePersistedReducer(STORAGE_KEYS.vocabProgress, vocabProgressReducer, EMPTY_PROGRESS, restoreVocabProgress);
  const [status, setStatus] = useState<IndexStatus>('idle');

  // Latest values for the async callbacks, so they never act on an old render's state.
  const latest = useRef({ savedIndex, sets });
  useEffect(() => {
    latest.current = { savedIndex, sets };
  }, [savedIndex, sets]);
  const inFlight = useRef<Promise<void> | null>(null);
  const setLoads = useRef(new Map<string, Promise<VocabSet | null>>());

  const refresh = useCallback(
    (force = false) => {
      if (inFlight.current || (!force && !indexIsStale(latest.current.savedIndex, Date.now()))) return;
      setStatus('loading');
      inFlight.current = fetchVocabIndex().then((index) => {
        inFlight.current = null;
        if (!index) return setStatus('offline');
        setSavedIndex({ index, fetchedAt: Date.now() });
        setSets((s) => pruneSets(s, index));
        setStatus('idle');
      });
    },
    [setSavedIndex, setSets],
  );

  const loadSet = useCallback(
    (id: string): Promise<VocabSet | null> => {
      const entry = latest.current.savedIndex?.index.sets.find((s) => s.id === id);
      const have = latest.current.sets[id];
      if (have && (!entry || have.hash === entry.hash)) return Promise.resolve(have.set);
      if (!entry) return Promise.resolve(null);
      const pending = setLoads.current.get(id);
      if (pending) return pending;
      const load = fetchVocabSet(entry).then((set) => {
        setLoads.current.delete(id);
        if (!set) return have?.set ?? null; // offline: an older saved version still beats nothing
        setSets((s) => ({ ...s, [id]: { hash: entry.hash, set } }));
        prefetchVocabArt(set);
        return set;
      });
      setLoads.current.set(id, load);
      return load;
    },
    [setSets],
  );

  const markListed = useCallback((ids: string[]) => dispatch({ type: 'listed', ids }), [dispatch]);
  const markOpened = useCallback((id: string) => dispatch({ type: 'opened', id }), [dispatch]);
  const recordScore = useCallback(
    (id: string, correct: number, total: number) => dispatch({ type: 'scored', id, correct, total }),
    [dispatch],
  );
  const resetVocab = useCallback(() => dispatch({ type: 'reset' }), [dispatch]);

  const entries = useMemo(() => savedIndex?.index.sets ?? [], [savedIndex]);
  const sections = useMemo(() => savedIndex?.index.sections ?? [], [savedIndex]);
  const saved = useMemo(() => new Set(Object.keys(sets)), [sets]);
  const value = useMemo(
    () => ({ entries, sections, status, saved, progress, refresh, loadSet, markListed, markOpened, recordScore, resetVocab }),
    [entries, sections, status, saved, progress, refresh, loadSet, markListed, markOpened, recordScore, resetVocab],
  );
  return <VocabContext.Provider value={value}>{children}</VocabContext.Provider>;
}

export function useVocab(): VocabContextValue {
  const ctx = useContext(VocabContext);
  if (!ctx) throw new Error('useVocab must be used inside <VocabProvider>');
  return ctx;
}
