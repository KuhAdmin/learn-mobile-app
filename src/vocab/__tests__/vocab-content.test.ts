/**
 * Every vocabulary set in content/vocab/ must pass the app's own validators exactly as it will be published,
 * so a set that reaches the CDN is one the app can show. `npm run vocab:publish` runs this first.
 */
import { describe, expect, it } from '@jest/globals';

import { quizFor } from '../quiz';
import { parseVocabIndex, parseVocabSet, POSITIONAL, type VocabSet } from '../schema';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { build } = require('../../../scripts/vocab-publish') as {
  build: () => { sets: { set: unknown; entry: { id: string; count: number } }[]; index: unknown };
};

const built = build();

describe('vocabulary content', () => {
  it('has sets, and the index is one the app accepts in full', () => {
    expect(built.sets.length).toBeGreaterThan(0);
    const index = parseVocabIndex(built.index);
    expect(index?.sets.map((s) => s.id)).toEqual(built.sets.map((s) => s.entry.id));
  });

  it.each(built.sets.map((s) => [s.entry.id, s] as const))('%s passes the app validator with nothing dropped', (_id, s) => {
    // toEqual: a misspelt field ("fromlabel") would be silently dropped by the parser, so it must not differ.
    const parsed = parseVocabSet(s.set);
    expect(parsed).toEqual(s.set);
    expect(parsed?.items.length).toBe(s.entry.count);
  });

  it.each(built.sets.map((s) => [s.entry.id, s.set as VocabSet] as const))('%s has a Quick Check with unique, unambiguous questions', (_id, set) => {
    const questions = quizFor(set);
    expect(questions.length).toBeGreaterThan(0);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    const texts = questions.flatMap((q) => [q.prompt, q.explanation, ...(q.type === 'multiple_choice' ? q.options.map((o) => o.text) : [])]);
    expect(texts.filter((t) => POSITIONAL.test(t))).toEqual([]);
    for (const q of questions)
      if (q.type === 'multiple_choice') expect(new Set(q.options.map((o) => o.text.toLowerCase())).size).toBe(q.options.length);
  });
});
