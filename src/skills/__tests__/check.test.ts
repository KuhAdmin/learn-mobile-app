import { describe, expect, it } from '@jest/globals';

import { advice, checkAnswer, copiesModel, countSentences } from '../check';
import type { Requirement } from '../schema';

const ADJ: Requirement = { label: 'an adjective', match: '#Adjective' };
const ADV: Requirement = { label: 'an adverb', match: '#Adverb' };
const PREP: Requirement = { label: 'a preposition', match: '#Preposition' };
const PAST: Requirement = { label: 'a past tense verb', match: '#PastTense' };
const BECAUSE: Requirement = { label: 'because', words: ['because', 'so that'] };

describe('checkAnswer', () => {
  it('finds each part of speech and where it is', () => {
    const text = 'We quickly ran under the old bridge.';
    const r = checkAnswer(text, [ADJ, ADV, PREP, PAST]);
    expect(r.requirements.map((x) => [x.met, x.found])).toEqual([
      [true, ['old']],
      [true, ['quickly']],
      [true, ['under']],
      [true, ['ran']],
    ]);
    expect(r.spans.map((s) => [text.slice(s.start, s.end), s.req])).toEqual([
      ['quickly', 1],
      ['ran', 3],
      ['under', 2],
      ['old', 0],
    ]);
    expect(r.allMet).toBe(true);
  });

  it('says what is missing', () => {
    const r = checkAnswer('The red car is in the garage.', [ADJ, ADV, PREP]);
    expect(r.requirements.map((x) => x.met)).toEqual([true, false, true]);
    expect(r.allMet).toBe(false);
  });

  it('highlights words without their punctuation', () => {
    const text = 'He runs fast.';
    const r = checkAnswer(text, [ADV]);
    expect(r.spans.map((s) => text.slice(s.start, s.end))).toEqual(['fast']);
  });

  it('matches listed words and phrases as whole words, in any case', () => {
    const r = checkAnswer('I left early, Because the bus was late. I ran so that I could catch it.', [BECAUSE]);
    expect(r.requirements[0].found).toEqual(['Because', 'so that']);
    expect(checkAnswer('The becauses were many and long.', [BECAUSE]).requirements[0].met).toBe(false);
  });

  it('counts sentences against the range', () => {
    expect(countSentences('One sentence here. And another one!')).toBe(2);
    expect(countSentences('  ')).toBe(0);
    const r = checkAnswer('I walked slowly to the big park.', [ADJ], { sentences: [2, 3] });
    expect(r.sentences).toEqual({ count: 1, min: 2, max: 3, ok: false });
    expect(r.allMet).toBe(false);
  });

  it('needs a real answer, in the learner’s own words', () => {
    expect(checkAnswer('Big.', [ADJ]).tooShort).toBe(true);
    expect(checkAnswer('Big.', [ADJ]).requirements[0].met).toBe(false);
    const model = 'My favourite place is a quiet café near my house.';
    const copied = checkAnswer('My favourite place is a quiet café near my house.', [ADJ], { model });
    expect(copied.copied).toBe(true);
    expect(copied.allMet).toBe(false);
    expect(copiesModel('I like a small shop by the river.', model)).toBe(false);
  });

  it('works on speech-to-text output (lower case, no punctuation)', () => {
    const r = checkAnswer('i will bring cold juice because it will be hot', [ADJ, BECAUSE]);
    expect(r.allMet).toBe(true);
  });
});

describe('advice', () => {
  const model = checkAnswer('The old dog slept quietly by the fire.', [ADJ, ADV]);

  it('names what is missing with the model answer word as an example', () => {
    const r = checkAnswer('The dog slept quietly at home.', [ADJ, ADV], { model: 'The old dog slept quietly by the fire.' });
    expect(r.allMet).toBe(false);
    expect(advice(r, 'speak', model)).toEqual([
      { ok: false, req: 0, text: 'Add an adjective, like “old” in the model answer.' },
      { ok: true, req: 1, text: 'Uses an adverb: quietly' },
    ]);
  });

  it('asks for a full sentence when too little was heard', () => {
    const r = checkAnswer('Old dog', [ADJ]);
    expect(advice(r, 'speak', model)[0]).toEqual({ ok: false, text: 'We heard only a few words. Say a full sentence.' });
    expect(advice(r, 'write')[0].text).toBe('Write a full sentence first.');
  });

  it('flags a copied model answer in the task’s own verb', () => {
    const text = 'The old dog slept quietly by the fire.';
    const r = checkAnswer(text, [ADJ, ADV], { model: text });
    expect(advice(r, 'speak', model)[0].text).toBe('That repeats the model answer. Say it in your own words.');
  });

  it('lists only what was done when everything is met, and never opens with a verdict', () => {
    const r = checkAnswer('A tiny cat purred softly.', [ADJ, ADV]);
    const rows = advice(r, 'speak', model);
    expect(rows.every((x) => x.ok)).toBe(true);
    expect(rows.some((x) => /^(correct|well done|not quite)/i.test(x.text))).toBe(false);
  });
});
