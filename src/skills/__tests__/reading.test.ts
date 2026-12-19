import { describe, expect, it } from '@jest/globals';

import { alignReading, heardWords, practiceWords, readingCursor, readingScore, readingWords, wordKey } from '../reading';

const PASSAGE = 'We will meet at the big gate at ten o’clock. My favourite place is the park.';
const words = readingWords(PASSAGE);
const align = (heard: string, final = false) => alignReading(words, heardWords(heard), { final });
const statuses = (heard: string, final = false) => align(heard, final).map((r) => r.status);

describe('readingWords', () => {
  it('keeps positions into the passage, without punctuation', () => {
    const w = words.find((x) => x.text.startsWith('o'))!;
    expect(w.text).toBe('o’clock');
    expect(PASSAGE.slice(w.start, w.end)).toBe('o’clock');
  });
});

describe('wordKey', () => {
  it('treats recogniser spellings as the same word', () => {
    expect(wordKey('10')).toBe(wordKey('ten'));
    expect(wordKey('favorite')).toBe(wordKey('favourite'));
    expect(wordKey('o’clock')).toBe(wordKey("o'clock"));
    expect(wordKey('color')).toBe(wordKey('Colour'));
    expect(wordKey('center')).toBe(wordKey('centre'));
    expect(wordKey('organize')).toBe(wordKey('organise'));
    expect(wordKey('three')).not.toBe(wordKey('tree'));
  });
});

describe('alignReading', () => {
  it('marks every word read for an exact reading, digits and US spelling included', () => {
    const r = statuses("we will meet at the big gate at 10 o'clock my favorite place is the park", true);
    expect(r.every((s) => s === 'read')).toBe(true);
    expect(readingScore(align("we will meet at the big gate at 10 o'clock my favorite place is the park", true)).met).toBe(true);
  });

  it('leaves the words not reached yet pending while live', () => {
    const r = statuses('we will meet at the');
    expect(r.slice(0, 5)).toEqual(['read', 'read', 'read', 'read', 'read']);
    expect(r.slice(5).every((s) => s === 'pending')).toBe(true);
    expect(readingCursor(align('we will meet at the'))).toBe(5);
  });

  it('skips a word that was not said and keeps following the reading', () => {
    const live = statuses('we will meet at the gate at ten');
    expect(live[5]).toBe('missed'); // "big"
    expect(live[6]).toBe('read'); // "gate"
    expect(readingCursor(align('we will meet at the gate at ten'))).toBe(9);
  });

  it('marks a different word in its place as wrong, with what was heard', () => {
    const r = align('we will meet at the bag gate', false);
    expect(r[5]).toEqual({ status: 'wrong', heard: 'bag', heardIndex: 5 });
  });

  it('ignores extra words and fillers', () => {
    const r = statuses('um we we will meet at the big gate', false);
    expect(r.slice(0, 7).every((s) => s === 'read')).toBe(true);
  });

  it('marks the words never reached as missed when final', () => {
    const r = statuses('we will meet at the big gate', true);
    expect(r.slice(7).every((s) => s === 'missed')).toBe(true);
    expect(readingScore(align('we will meet at the big gate', true)).met).toBe(false);
  });
});

describe('practiceWords', () => {
  it('lists missed and misread words once each, in order', () => {
    const r = align('we will meat at big gate at ten o’clock my favourite place is park', true);
    expect(practiceWords(words, r)).toEqual([
      { word: 'meet', heard: 'meat', heardIndex: 2 },
      { word: 'the' },
    ]);
  });
});

describe('readingScore', () => {
  it('needs 90% of the words read right', () => {
    expect(readingScore([...Array(9).fill({ status: 'read' }), { status: 'missed' }]).met).toBe(true);
    expect(readingScore([...Array(8).fill({ status: 'read' }), { status: 'missed' }, { status: 'wrong' }]).met).toBe(false);
    expect(readingScore([]).met).toBe(false);
  });
});
