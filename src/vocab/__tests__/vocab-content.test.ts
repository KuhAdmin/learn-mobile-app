/**
 * Every vocabulary set in content/vocab/ must pass the app's own validators exactly as it will be published,
 * so a set that reaches the CDN is one the app can show. `npm run vocab:publish` runs this first.
 */
import { describe, expect, it } from '@jest/globals';

import { quizFor } from '../quiz';
import { parseVocabIndex, parseVocabSet, POSITIONAL, type VocabSet } from '../schema';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { build, normalizeTerm, duplicateTerms, readSources } = require('../../../scripts/vocab-publish') as {
  build: () => { sets: Built[]; drafts: Built[]; index: unknown };
  normalizeTerm: (t: string) => string;
  duplicateTerms: (sources: unknown[]) => { term: string; sets: string[] }[];
  readSources: () => unknown[];
};
type Built = { set: unknown; entry: { id: string; count: number } };

const built = build();
// Drafts aren't published, but they're checked the same way so they're ready when un-drafted.
const every = [...built.sets, ...built.drafts];

describe('vocabulary content', () => {
  it('has sets, and the index is one the app accepts in full, sections included', () => {
    expect(built.sets.length).toBeGreaterThan(0);
    // toEqual on the whole index: nothing the publish step writes may be dropped by the app's parser.
    expect(parseVocabIndex(built.index)).toEqual(built.index);
  });

  it('puts every published set in a listed section, and lists no empty section', () => {
    const index = parseVocabIndex(built.index)!;
    const ids = new Set(index.sections.map((s) => s.id));
    expect(index.sets.filter((s) => !s.section || !ids.has(s.section)).map((s) => s.id)).toEqual([]);
    expect(index.sections.filter((sec) => !index.sets.some((s) => s.section === sec.id)).map((s) => s.id)).toEqual([]);
  });

  it('uses section icons the app has', () => {
    const glyphs = require('@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json') as Record<string, number>;
    const index = parseVocabIndex(built.index)!;
    expect(index.sections.filter((s) => !s.icon || !(s.icon in glyphs)).map((s) => s.id)).toEqual([]);
    expect(index.sets.filter((s) => s.icon && !(s.icon in glyphs)).map((s) => s.id)).toEqual([]);
  });

  it.each(every.map((s) => [s.entry.id, s] as const))('%s passes the app validator with nothing dropped', (_id, s) => {
    // toEqual: a misspelt field ("fromlabel") would be silently dropped by the parser, so it must not differ.
    const parsed = parseVocabSet(s.set);
    expect(parsed).toEqual(s.set);
    expect(parsed?.items.length).toBe(s.entry.count);
  });

  it.each(every.map((s) => [s.entry.id, s.set as VocabSet] as const))('%s has a Quick Check with unique, unambiguous questions', (_id, set) => {
    const questions = quizFor(set);
    expect(questions.length).toBeGreaterThan(0);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    const texts = questions.flatMap((q) => [q.prompt, q.explanation, ...(q.type === 'multiple_choice' ? q.options.map((o) => o.text) : [])]);
    expect(texts.filter((t) => POSITIONAL.test(t))).toEqual([]);
    for (const q of questions)
      if (q.type === 'multiple_choice') expect(new Set(q.options.map((o) => o.text.toLowerCase())).size).toBe(q.options.length);
    // Matching is graded on exact pairs, so a repeated tile would mark a right answer wrong.
    for (const q of questions)
      if (q.type === 'match_the_pair') expect(new Set(q.right.map((r) => r.text.toLowerCase())).size).toBe(q.right.length);
    // No two questions are the same question: same prompt and same choices (a shared prompt like "Which sounds
    // more natural?" is fine when the choices differ).
    const keys = questions.map((q) =>
      JSON.stringify([q.prompt, q.type === 'multiple_choice' ? q.options.map((o) => o.text).sort() : q.type === 'match_the_pair' ? q.left.map((l) => l.text) : q.id]),
    );
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('each expression is taught once', () => {
  it('has no expression in two sets', () => {
    expect(duplicateTerms(readSources())).toEqual([]);
  });

  it('compares expressions ignoring case, quotes, punctuation and a leading article', () => {
    expect(normalizeTerm('A blessing in disguise!')).toBe(normalizeTerm('blessing in disguise'));
    expect(normalizeTerm('“To hit the books”')).toBe('hit the books');
    expect(normalizeTerm('She’d')).toBe("she'd");
  });

  it('flags a repeat across sets, using term, word, to or a corrected reply', () => {
    const sources = [
      { id: 'a', kind: 'upgrade', items: [{ term: 'Hit the books', from: 'I study hard.', to: 'I hit the books.' }] },
      { id: 'b', kind: 'upgrade', items: [{ term: 'hit the books!', from: 'x', to: 'y' }, { from: 'p', to: 'Me too.' }] },
      { id: 'c', kind: 'right_word', items: [{ sentence: 'A wedge of lemon.', word: 'wedge' }, { sentence: 'A wedge of melon.', word: 'wedge' }] },
      { id: 'd', kind: 'dialogue', items: [{ lines: [{ speaker: 'A', text: 'I love it.' }, { speaker: 'B', text: 'Me too.', wrong: 'Me neither.' }] }] },
    ];
    // A word repeated inside one right-word set (wedge) is fine.
    expect(duplicateTerms(sources).map((d) => [d.term, d.sets])).toEqual([
      ['hit the books', ['a', 'b']],
      ['me too', ['b', 'd']],
    ]);
  });
});
