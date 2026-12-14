import { describe, expect, it } from '@jest/globals';

import { blankOut, matchGroups, quizFor, spread } from '../quiz';
import { vocabSetUrl } from '../remote';
import { parseVocabIndex, parseVocabSet } from '../schema';
import { FALLBACK_SECTION_ICON, groupSets } from '../sections';
import { highlightParts, plainLine } from '../text';

const rightWord = {
  id: 'not-moving',
  title: 'Not moving',
  kind: 'right_word',
  insteadOf: 'moving',
  items: [
    { sentence: 'The flag is fluttering.', word: 'fluttering', meaning: 'moving quickly in the wind' },
    { sentence: 'The clouds are drifting.', word: 'drifting', meaning: 'moving slowly' },
    { sentence: 'The leaves are rustling.', word: 'rustling' },
  ],
};

describe('parseVocabSet', () => {
  it('accepts a good set and keeps its fields', () => {
    expect(parseVocabSet(rightWord)).toEqual(rightWord);
  });

  it('rejects malformed sets and items', () => {
    expect(parseVocabSet(null)).toBeNull();
    expect(parseVocabSet({ ...rightWord, id: 'Not Moving' })).toBeNull();
    expect(parseVocabSet({ ...rightWord, items: [] })).toBeNull();
    // The marked word must be in its sentence.
    expect(parseVocabSet({ ...rightWord, items: [{ sentence: 'The flag waves.', word: 'fluttering' }] })).toBeNull();
    expect(parseVocabSet({ id: 'x', title: 'X', kind: 'upgrade', items: [{ from: 'Same.', to: 'Same.' }] })).toBeNull();
    expect(parseVocabSet({ id: 'x', title: 'X', kind: 'dialogue', items: [{ lines: [{ speaker: 'A', text: 'Hi' }] }] })).toBeNull();
  });

  it('accepts a plain line on a right-word item, but not an empty or identical one', () => {
    const item = rightWord.items[0];
    expect(parseVocabSet({ ...rightWord, items: [{ ...item, from: 'The flag is moving.' }] })?.items[0]).toMatchObject({ from: 'The flag is moving.' });
    expect(parseVocabSet({ ...rightWord, items: [{ ...item, from: ' ' }] })).toBeNull();
    expect(parseVocabSet({ ...rightWord, items: [{ ...item, from: item.sentence }] })).toBeNull();
  });

  it('skips kinds this app version does not know', () => {
    expect(parseVocabSet({ ...rightWord, kind: 'idiom_wheel' })).toBeNull();
  });

  it('only accepts pictures under vocab/art/', () => {
    const art = { src: 'vocab/art/not-moving/flag.1a2b3c4d.webp', aspect: 1.5, label: 'A flag' };
    const withArt = { ...rightWord, items: [{ ...rightWord.items[0], art }] };
    expect(parseVocabSet(withArt)?.items[0]).toMatchObject({ art });
    expect(parseVocabSet({ ...withArt, items: [{ ...rightWord.items[0], art: { ...art, src: 'https://evil.example/x.webp' } }] })).toBeNull();
  });

  it('rejects authored questions that point at an option position', () => {
    const q = { id: 'q1', type: 'multiple_choice', prompt: 'Pick one', explanation: 'Because.', options: [{ id: 'a', text: 'All of the above' }, { id: 'b', text: 'No' }], correctIds: ['b'] };
    expect(parseVocabSet({ ...rightWord, questions: [q] })).toBeNull();
    expect(parseVocabSet({ ...rightWord, questions: [{ ...q, options: [{ id: 'a', text: 'Yes' }, q.options[1]] }] })?.questions).toHaveLength(1);
  });
});

describe('parseVocabIndex', () => {
  const entry = { id: 'not-moving', title: 'Not moving', kind: 'right_word', count: 3, hash: '0123abcd', added: '2026-12-13' };

  it('drops unknown kinds, bad entries and repeated ids, keeping the rest', () => {
    const index = parseVocabIndex({
      version: 1,
      sets: [entry, { ...entry, id: 'future', kind: 'idiom_wheel' }, { ...entry, id: 'bad', hash: 'xyz' }, { ...entry, title: 'Again' }],
    });
    expect(index?.sets).toEqual([entry]);
  });

  it('rejects another format version', () => {
    expect(parseVocabIndex({ version: 2, sets: [entry] })).toBeNull();
    expect(parseVocabIndex('nope')).toBeNull();
  });

  it('builds the set URL from id and hash', () => {
    expect(vocabSetUrl(entry, 'https://cdn.test')).toBe('https://cdn.test/vocab/sets/not-moving.0123abcd.json');
  });
});

describe('quizFor', () => {
  it('right_word: one matching question plus meaning questions, every one with a single answer', () => {
    const set = parseVocabSet(rightWord)!;
    const qs = quizFor(set);
    expect(qs.map((q) => q.type)).toEqual(['match_the_pair', 'multiple_choice', 'multiple_choice']);
    const match = qs[0];
    if (match.type !== 'match_the_pair') throw new Error('expected a match');
    expect(match.left[0].text).toBe('The flag is _____.');
    expect(match.right.map((r) => r.text)).toEqual(['fluttering', 'drifting', 'rustling']);
    const meaning = qs[1];
    if (meaning.type !== 'multiple_choice') throw new Error('expected a choice');
    expect(meaning.options.find((o) => meaning.correctIds.includes(o.id))?.text).toBe('fluttering');
  });

  it('upgrade: the better line is right; context questions ask for a reply', () => {
    const set = parseVocabSet({
      id: 'short-answers',
      title: 'Short answers',
      kind: 'upgrade',
      items: [{ context: 'Can you wait?', from: 'Yes, I will.', to: 'Yes, I can.' }, { from: 'very hungry', to: 'starving' }],
    })!;
    const [a, b] = quizFor(set);
    expect(a.prompt).toBe('“Can you wait?” Which reply fits best?');
    expect(b.prompt).toBe('Which sounds more natural?');
    if (a.type !== 'multiple_choice') throw new Error('expected a choice');
    expect(a.options.find((o) => a.correctIds.includes(o.id))?.text).toBe('Yes, I can.');
  });

  it('dialogue: a question per line that has a common wrong reply', () => {
    const set = parseVocabSet({
      id: 'me-too',
      title: 'Me too',
      kind: 'dialogue',
      items: [{ lines: [{ speaker: 'Host', text: 'I don’t like spicy food.' }, { speaker: 'Guest', text: 'Me neither.', wrong: 'Me too.' }] }],
    })!;
    const qs = quizFor(set);
    expect(qs).toHaveLength(1);
    expect(qs[0].prompt).toBe('Host: “I don’t like spicy food.” What should Guest reply?');
  });

  it('uses authored questions when a set has them', () => {
    const q = { id: 'q1', type: 'true_false', prompt: 'Starving means very hungry.', explanation: 'It does.', correct: true };
    const set = { id: 's', title: 'S', kind: 'upgrade', items: [{ from: 'very hungry', to: 'starving' }] };
    expect(quizFor(parseVocabSet({ ...set, questions: [q] })!)).toEqual([q]);
    // The removed "Describe it" kind is now unknown, so an old scene set is skipped.
    expect(parseVocabSet({ ...set, kind: 'scene', items: [{ sentence: 'He knocks it off.', words: ['off'] }] })).toBeNull();
  });

  it('never puts the same word twice in one matching question', () => {
    const w = (word: string) => ({ word });
    const groups = matchGroups(['clove', 'wedge', 'slice', 'wedge', 'kernel', 'grain', 'slice'].map(w), 5);
    expect(groups.map((g) => g.map((i) => i.word))).toEqual([
      ['clove', 'wedge', 'slice', 'kernel', 'grain'],
      ['wedge', 'slice'],
    ]);
    // No repeats: plain chunks of five, in order (the ids of existing sets' questions don't change).
    expect(matchGroups('abcdefg'.split('').map(w), 5).map((g) => g.length)).toEqual([5, 2]);
  });

  it('spreads picks evenly and blanks the first match only', () => {
    expect(spread(3, 6)).toEqual([0, 1, 2]);
    expect(spread(10, 4)).toEqual([0, 2, 5, 7]);
    expect(blankOut('Add, then add more.', 'add')).toBe('_____, then add more.');
  });
});

describe('highlightParts', () => {
  it('marks whole words only, any case, longest first', () => {
    expect(highlightParts('I add salt to the address.', ['add'])).toEqual([
      { text: 'I ', hit: false },
      { text: 'add', hit: true },
      { text: ' salt to the address.', hit: false },
    ]);
    expect(highlightParts('He knocks it off the table.', ['Knocks', 'off', 'off the table']).filter((p) => p.hit).map((p) => p.text)).toEqual([
      'knocks',
      'off the table',
    ]);
  });
});

describe('plainLine', () => {
  it('swaps the precise word for the plain one, keeping a capital', () => {
    expect(plainLine({ sentence: 'The flag is fluttering.', word: 'fluttering' }, 'moving')).toBe('The flag is moving.');
    expect(plainLine({ sentence: 'I spread butter on the bread.', word: 'spread' }, 'put')).toBe('I put butter on the bread.');
    expect(plainLine({ sentence: 'Fluttering flags line the street.', word: 'fluttering' }, 'moving')).toBe('Moving flags line the street.');
  });

  it('prefers the item’s own plain line, and has none without one', () => {
    expect(plainLine({ sentence: 'I add salt to the soup.', word: 'add', from: 'I put salt in the soup.' }, 'put')).toBe('I put salt in the soup.');
    expect(plainLine({ sentence: 'The flag is fluttering.', word: 'fluttering' })).toBeUndefined();
  });
});

describe('sections', () => {
  const e = (id: string, kind: 'right_word' | 'upgrade' | 'dialogue', section?: string) => ({
    id, title: id, kind, count: 1, hash: '0123abcd', added: '2026-12-14', ...(section ? { section } : {}),
  });

  it('parses sections, dropping bad and repeated ones; an old index has none', () => {
    const index = parseVocabIndex({
      version: 1,
      sections: [{ id: 'idioms', title: 'Idioms', icon: 'comment-quote-outline' }, { id: 'Bad Id', title: 'X' }, { id: 'idioms', title: 'Again' }],
      sets: [e('a', 'upgrade', 'idioms'), { ...e('b', 'upgrade'), section: 'Not An Id' }],
    });
    expect(index?.sections).toEqual([{ id: 'idioms', title: 'Idioms', icon: 'comment-quote-outline' }]);
    expect(index?.sets.map((s) => s.section)).toEqual(['idioms', undefined]);
    expect(parseVocabIndex({ version: 1, sets: [] })?.sections).toEqual([]);
  });

  it('groups by section in order, hides empty sections, and falls back to the kind', () => {
    const groups = groupSets(
      {
        sections: [
          { id: 'idioms', title: 'Idioms', subtitle: 'For IELTS', icon: 'good-icon' },
          { id: 'empty', title: 'Empty', icon: 'good-icon' },
          { id: 'better', title: 'Say it better', icon: 'missing-icon' },
        ],
        sets: [e('a', 'upgrade', 'better'), e('b', 'upgrade', 'idioms'), e('c', 'dialogue'), e('d', 'upgrade', 'gone'), e('f', 'upgrade', 'idioms')],
      },
      (name) => name === 'good-icon' || name === 'forum-outline' || name === 'auto-fix',
    );
    expect(groups.map((g) => [g.title, g.icon, g.sets.map((s) => s.id)])).toEqual([
      ['Idioms', 'good-icon', ['b', 'f']],
      ['Say it better', FALLBACK_SECTION_ICON, ['a']],
      // No section, or an unknown one: grouped by kind, so the set is never hidden.
      ['Say it better', 'auto-fix', ['d']],
      ['Conversations', 'forum-outline', ['c']],
    ]);
    expect(groups[0].subtitle).toBe('For IELTS');
  });
});
