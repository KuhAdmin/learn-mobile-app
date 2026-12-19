/**
 * "Use it" units from the CDN, kept on the device (see `skills-model.ts` for the saved shapes).
 *
 * The saved index is used at once; a newer one is fetched in the background (`refresh`). A unit is
 * downloaded the first time it's opened (or when its lesson finishes) and kept, so its text works offline.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { fetchSkillsIndex, fetchSkillsUnit } from '@/skills/remote';
import type { SkillsUnit } from '@/skills/schema';

import {
  pruneUnits,
  restoreSavedSkillsIndex,
  restoreSavedUnits,
  restoreSkillsProgress,
  skillsIndexIsStale,
  skillsProgressReducer,
  type SavedSkillsIndex,
  type SavedUnits,
  type SkillsProgress,
} from './skills-model';
import { readJSON, STORAGE_KEYS, usePersistedReducer, writeJSON } from './storage';

interface SkillsContextValue {
  /** Topic ids that have a published unit. */
  available: ReadonlySet<string>;
  /** Results of finished units, by topic id. */
  progress: SkillsProgress;
  /** Checks the CDN for a newer index, unless the saved one is only a few minutes old (or `force`). */
  refresh: (force?: boolean) => void;
  /** The unit, from the device or else the CDN; null when it can't be had (offline and never opened). */
  loadUnit: (id: string) => Promise<SkillsUnit | null>;
  recordFinish: (id: string, correct: number, total: number) => void;
  resetSkills: () => void;
}

const SkillsContext = createContext<SkillsContextValue | null>(null);

function usePersistedState<T>(key: string, restore: (raw: unknown) => T | null, initial: T) {
  const [value, setValue] = useState<T>(() => restore(readJSON(key)) ?? initial);
  useEffect(() => writeJSON(key, value), [key, value]);
  return [value, setValue] as const;
}

export function SkillsProvider({ children }: { children: ReactNode }) {
  const [savedIndex, setSavedIndex] = usePersistedState<SavedSkillsIndex | null>(STORAGE_KEYS.skillsIndex, restoreSavedSkillsIndex, null);
  const [units, setUnits] = usePersistedState<SavedUnits>(STORAGE_KEYS.skillsUnits, restoreSavedUnits, {});
  const [progress, dispatch] = usePersistedReducer(STORAGE_KEYS.skillsProgress, skillsProgressReducer, {}, restoreSkillsProgress);

  // Latest values for the async callbacks, so they never act on an old render's state.
  const latest = useRef({ savedIndex, units });
  useEffect(() => {
    latest.current = { savedIndex, units };
  }, [savedIndex, units]);
  const inFlight = useRef<Promise<void> | null>(null);
  const loads = useRef(new Map<string, Promise<SkillsUnit | null>>());

  const refresh = useCallback(
    (force = false) => {
      if (inFlight.current || (!force && !skillsIndexIsStale(latest.current.savedIndex, Date.now()))) return;
      inFlight.current = fetchSkillsIndex().then((index) => {
        inFlight.current = null;
        if (!index) return;
        setSavedIndex({ index, fetchedAt: Date.now() });
        setUnits((u) => pruneUnits(u, index));
      });
    },
    [setSavedIndex, setUnits],
  );

  // Check once when the app starts; screens call `refresh` again when they open.
  useEffect(() => refresh(), [refresh]);

  const loadUnit = useCallback(
    (id: string): Promise<SkillsUnit | null> => {
      const entry = latest.current.savedIndex?.index.units.find((u) => u.id === id);
      const have = latest.current.units[id];
      if (have && (!entry || have.hash === entry.hash)) return Promise.resolve(have.unit);
      if (!entry) return Promise.resolve(null);
      const pending = loads.current.get(id);
      if (pending) return pending;
      const load = fetchSkillsUnit(entry).then((unit) => {
        loads.current.delete(id);
        if (!unit) return have?.unit ?? null; // offline: an older saved version still beats nothing
        setUnits((u) => ({ ...u, [id]: { hash: entry.hash, unit } }));
        return unit;
      });
      loads.current.set(id, load);
      return load;
    },
    [setUnits],
  );

  const recordFinish = useCallback(
    (id: string, correct: number, total: number) =>
      dispatch({ type: 'finished', id, correct, total, at: new Date().toISOString() }),
    [dispatch],
  );
  const resetSkills = useCallback(() => dispatch({ type: 'reset' }), [dispatch]);

  const available = useMemo(() => new Set((savedIndex?.index.units ?? []).map((u) => u.id)), [savedIndex]);
  const value = useMemo(
    () => ({ available, progress, refresh, loadUnit, recordFinish, resetSkills }),
    [available, progress, refresh, loadUnit, recordFinish, resetSkills],
  );
  return <SkillsContext.Provider value={value}>{children}</SkillsContext.Provider>;
}

export function useSkills(): SkillsContextValue {
  const ctx = useContext(SkillsContext);
  if (!ctx) throw new Error('useSkills must be used inside <SkillsProvider>');
  return ctx;
}
