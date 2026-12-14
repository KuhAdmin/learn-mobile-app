import { describe, expect, it } from '@jest/globals';

import {
  EMPTY_PROGRESS,
  indexIsStale,
  INDEX_MAX_AGE_MS,
  pruneSets,
  restoreSavedIndex,
  restoreSavedSets,
  restoreVocabProgress,
  vocabProgressReducer,
} from '../vocab-model';

const entry = { id: 'a', title: 'A', kind: 'upgrade' as const, count: 1, hash: '0123abcd', added: '2026-12-13' };
const set = { id: 'a', title: 'A', kind: 'upgrade', items: [{ from: 'very hungry', to: 'starving' }] };

describe('vocab model', () => {
  it('restores a saved index, or nothing when it is unusable', () => {
    expect(restoreSavedIndex({ fetchedAt: 5, index: { version: 1, sets: [entry] } })).toEqual({ fetchedAt: 5, index: { version: 1, sections: [], sets: [entry] } });
    expect(restoreSavedIndex({ fetchedAt: '5', index: { version: 1, sets: [] } })).toBeNull();
    expect(restoreSavedIndex({ fetchedAt: 5, index: { version: 9, sets: [] } })).toBeNull();
    expect(restoreSavedIndex(undefined)).toBeNull();
  });

  it('restores only valid sets saved under their own id', () => {
    expect(restoreSavedSets({ a: { hash: '0123abcd', set }, b: { hash: '0123abcd', set }, c: { hash: 'nope', set } })).toEqual({
      a: { hash: '0123abcd', set },
    });
    expect(restoreSavedSets([])).toBeNull();
  });

  it('restores progress, dropping impossible scores', () => {
    expect(restoreVocabProgress({ known: ['a', 'a', 3], best: { a: { correct: 2, total: 3 }, b: { correct: 4, total: 3 }, c: { correct: 0, total: 0 } } })).toEqual({
      known: ['a'],
      best: { a: { correct: 2, total: 3 } },
    });
    expect(restoreVocabProgress('x')).toBeNull();
  });

  it('marks everything known on the first visit only, so later sets show as new until opened', () => {
    const first = vocabProgressReducer(EMPTY_PROGRESS, { type: 'listed', ids: ['a', 'b'] });
    expect(first.known).toEqual(['a', 'b']);
    const later = vocabProgressReducer(first, { type: 'listed', ids: ['a', 'b', 'c'] });
    expect(later).toBe(first);
    expect(vocabProgressReducer(later, { type: 'opened', id: 'c' }).known).toEqual(['a', 'b', 'c']);
  });

  it('keeps the best score', () => {
    const s1 = vocabProgressReducer(EMPTY_PROGRESS, { type: 'scored', id: 'a', correct: 2, total: 4 });
    expect(vocabProgressReducer(s1, { type: 'scored', id: 'a', correct: 1, total: 4 })).toBe(s1);
    expect(vocabProgressReducer(s1, { type: 'scored', id: 'a', correct: 4, total: 4 }).best.a).toEqual({ correct: 4, total: 4 });
    expect(vocabProgressReducer(s1, { type: 'reset' })).toEqual(EMPTY_PROGRESS);
  });

  it('checks the index again after a few minutes, and prunes unpublished sets', () => {
    expect(indexIsStale(null, 0)).toBe(true);
    const saved = { fetchedAt: 1000, index: { version: 1 as const, sections: [], sets: [entry] } };
    expect(indexIsStale(saved, 1000 + INDEX_MAX_AGE_MS)).toBe(false);
    expect(indexIsStale(saved, 1001 + INDEX_MAX_AGE_MS)).toBe(true);
    const sets = restoreSavedSets({ a: { hash: '0123abcd', set }, z: { hash: '0123abcd', set: { ...set, id: 'z' } } })!;
    expect(Object.keys(pruneSets(sets, saved.index))).toEqual(['a']);
  });
});
