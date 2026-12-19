import { describe, expect, it } from '@jest/globals';

import type { Answer } from '@/lessons/answers';

import {
  pruneUnits,
  restoreSavedSkillsIndex,
  restoreSavedUnits,
  restoreSkillsProgress,
  skillsIndexIsStale,
  skillsProgressReducer,
  SKILLS_INDEX_MAX_AGE_MS,
} from '@/state/skills-model';

import { READ_ALOUD, stepSkill, unitSteps } from '../flow';
import { unitScore } from '../score';
import { speechAvailable } from '../speech';
import { gradedQuestions, parseSkillsIndex, parseSkillsUnit, unitAudio } from '../schema';

const mc = (id: string) => ({
  id,
  type: 'multiple_choice',
  prompt: `Question ${id}?`,
  explanation: 'Because.',
  options: [
    { id: 'a', text: 'yes' },
    { id: 'b', text: 'no' },
  ],
  correctIds: ['a'],
});

const unit = () => ({
  id: 's1.1.02',
  title: 'Use it: parts of speech',
  scene: 'A picnic.',
  read: { title: 'A note', text: 'Hi.\n\nBye.', questions: [mc('r1'), mc('r2')] },
  listen: {
    title: 'A call',
    lines: [
      { speaker: 'Ravi', text: 'Hello?', audio: 'skills/audio/0123456789abcdef.mp3' },
      { speaker: 'Maya', text: 'Hi!' },
    ],
    questions: [mc('l1')],
  },
  speak: {
    prompts: [
      {
        prompt: 'Say hi.',
        model: 'Hi!',
        requirements: [{ label: 'an adjective', match: '#Adjective' }],
        audio: 'skills/audio/fedcba9876543210.mp3',
      },
    ],
  },
  write: {
    questions: [{ id: 'w1', type: 'fill_blank', prompt: 'Fill ___.', explanation: 'So.', blanks: [{ id: 'b1', accepted: ['so'] }] }],
    task: {
      prompt: 'Write.',
      model: 'I wrote.',
      requirements: [
        { label: 'an adverb', match: '#Adverb' },
        { label: 'because', words: ['because'] },
      ],
      sentences: [2, 3],
    },
  },
});

describe('parseSkillsUnit', () => {
  it('accepts a whole unit', () => {
    const u = parseSkillsUnit(unit());
    expect(u?.id).toBe('s1.1.02');
    expect(gradedQuestions(u!).map((q) => q.id)).toEqual(['r1', 'r2', 'l1', 'w1']);
    expect(unitAudio(u!)).toEqual(['skills/audio/0123456789abcdef.mp3', 'skills/audio/fedcba9876543210.mp3']);
  });

  it('rejects the whole unit when any part is wrong', () => {
    const bad: ((u: ReturnType<typeof unit>) => void)[] = [
      (u) => ((u as Record<string, unknown>).id = '../x'),
      (u) => (u.read.questions = []),
      (u) => (u.listen.lines = [u.listen.lines[0]]),
      (u) => (u.listen.lines[0].audio = 'https://evil.example/a.mp3'),
      (u) => (u.speak.prompts = []),
      (u) => (u.write.task.requirements = []),
      (u) => ((u.write.task.requirements[0] as Record<string, unknown>).words = ['x']), // both match and words
      (u) => ((u.write.task as Record<string, unknown>).sentences = [3, 2]),
      (u) => (u.speak.prompts[0].requirements = [{ label: 'x' } as never]),
      (u) => (u.write.questions[0].id = 'r1'), // a question id used twice
      (u) => (u.read.questions[0].options[1].text = 'all of the above'),
      (u) => (u.speak.prompts[0].prompt = 'Choose option B.'),
    ];
    for (const change of bad) {
      const u = unit();
      change(u);
      expect(parseSkillsUnit(u)).toBeNull();
    }
  });
});

describe('parseSkillsIndex', () => {
  it('drops bad entries and repeats', () => {
    const index = parseSkillsIndex({
      version: 1,
      units: [
        { id: 's1.1.02', title: 'A', hash: '0123abcd' },
        { id: 's1.1.02', title: 'B', hash: '0123abcd' },
        { id: 's1.1.03', title: 'C', hash: 'nothex!!' },
      ],
    });
    expect(index?.units.map((u) => u.title)).toEqual(['A']);
    expect(parseSkillsIndex({ version: 2, units: [] })).toBeNull();
  });
});

describe('unitSteps', () => {
  it('goes read → listen → speak → write, then the result', () => {
    const steps = unitSteps(parseSkillsUnit(unit())!);
    expect(steps.map((s) => s.kind)).toEqual([
      'intro', 'text', 'question', 'question', 'text', 'question', 'readAloud', 'speak', 'question', 'freeWrite', 'result',
    ]);
    expect(steps.map(stepSkill)).toEqual([null, 'read', 'read', 'read', 'listen', 'listen', 'speak', 'speak', 'write', 'write', null]);
    expect(steps.filter((s) => s.kind === 'readAloud' || s.kind === 'speak').map((s) => ('number' in s ? s.number : 1))).toEqual([1, 2]);
  });
});

describe('skills progress', () => {
  it('keeps the first finish date and the best score', () => {
    let s = skillsProgressReducer({}, { type: 'finished', id: 'a', correct: 3, total: 6, at: '2026-12-19T00:00:00.000Z' });
    s = skillsProgressReducer(s, { type: 'finished', id: 'a', correct: 2, total: 6, at: '2026-12-20T00:00:00.000Z' });
    expect(s.a).toEqual({ correct: 3, total: 6, finishedAt: '2026-12-19T00:00:00.000Z' });
    s = skillsProgressReducer(s, { type: 'finished', id: 'a', correct: 6, total: 6, at: '2026-12-21T00:00:00.000Z' });
    expect(s.a).toEqual({ correct: 6, total: 6, finishedAt: '2026-12-19T00:00:00.000Z' });
    expect(skillsProgressReducer(s, { type: 'finished', id: 'b', correct: 7, total: 6, at: 'x' })).toBe(s);
    expect(skillsProgressReducer(s, { type: 'reset' })).toEqual({});
  });

  it('restores only valid saved values', () => {
    expect(restoreSkillsProgress('nope')).toBeNull();
    expect(
      restoreSkillsProgress({
        a: { correct: 2, total: 4, finishedAt: '2026-12-19T00:00:00.000Z' },
        b: { correct: 5, total: 4, finishedAt: '2026-12-19T00:00:00.000Z' },
        c: { correct: 1, total: 4, finishedAt: 'never' },
      }),
    ).toEqual({ a: { correct: 2, total: 4, finishedAt: '2026-12-19T00:00:00.000Z' } });

    expect(restoreSavedSkillsIndex({ fetchedAt: 5, index: { version: 1, units: [] } })).toEqual({ fetchedAt: 5, index: { version: 1, units: [] } });
    expect(restoreSavedSkillsIndex({ fetchedAt: 'x', index: { version: 1, units: [] } })).toBeNull();

    const saved = restoreSavedUnits({ 's1.1.02': { hash: '0123abcd', unit: unit() }, wrongid: { hash: '0123abcd', unit: unit() }, bad: { hash: 'x' } });
    expect(Object.keys(saved!)).toEqual(['s1.1.02']);
  });

  it('prunes unpublished units and knows when the index is stale', () => {
    const saved = restoreSavedUnits({ 's1.1.02': { hash: '0123abcd', unit: unit() } })!;
    expect(pruneUnits(saved, { version: 1, units: [] })).toEqual({});
    expect(pruneUnits(saved, { version: 1, units: [{ id: 's1.1.02', title: 'x', hash: '0123abcd' }] })).toBe(saved);
    expect(skillsIndexIsStale(null, 0)).toBe(true);
    expect(skillsIndexIsStale({ index: { version: 1, units: [] }, fetchedAt: 0 }, SKILLS_INDEX_MAX_AGE_MS - 1)).toBe(false);
  });
});

describe('unitScore', () => {
  it('counts marked questions and the open tasks the app checked, not self-checks', () => {
    const u = parseSkillsUnit(unit())!;
    const right: Answer = { kind: 'choice', id: 'a' };
    const answers: Record<string, Answer> = { r1: right, r2: { kind: 'choice', id: 'b' }, l1: right, w1: { kind: 'text', values: ['so'] } };
    const s = unitScore(u, answers, { 0: { auto: true, met: false } }, { auto: true, met: true });
    expect(s.skills.map((k) => [k.skill, k.correct, k.total])).toEqual([
      ['read', 1, 2],
      ['listen', 1, 1],
      ['speak', 0, 1],
      ['write', 2, 2],
    ]);
    expect([s.correct, s.total]).toEqual([4, 6]);
    const selfChecked = unitScore(u, answers, { 0: { auto: false, met: true } }, null);
    expect(selfChecked.skills[2]).toEqual({ skill: 'speak', correct: 0, total: 0 });
    expect(selfChecked.skills[3]).toEqual({ skill: 'write', correct: 1, total: 1 });
  });

  it('counts reading aloud as one speaking task, unless the phone has no speech to text', () => {
    const u = parseSkillsUnit(unit())!;
    const read = unitScore(u, {}, { [READ_ALOUD]: { auto: true, met: true }, 0: { auto: true, met: false } }, null);
    expect(read.skills[2]).toEqual({ skill: 'speak', correct: 1, total: 2 });
    const noSpeech = unitScore(u, {}, { [READ_ALOUD]: { auto: false, met: false } }, null);
    expect(noSpeech.skills[2]).toEqual({ skill: 'speak', correct: 0, total: 0 });
  });
});

describe('speech', () => {
  it('reports unavailable instead of crashing without the native module', () => {
    expect(speechAvailable()).toBe(false);
  });
});
