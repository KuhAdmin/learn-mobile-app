/**
 * Every "Use it" unit in content/skills/ must load in the app exactly as `npm run skills:publish` publishes it
 * (a misspelt or unknown field fails), ask each question once, and not copy sentences from its lesson.
 */
import { describe, expect, it } from '@jest/globals';

import { checkAnswer } from '../check';
import { gradedQuestions, parseSkillsUnit } from '../schema';

interface Built {
  unit: { id: string };
}
interface Source {
  id: string;
}
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { build, readSources, lessonFiles, lessonSentences, normSentence, spokenLines, readVoices } = require('../../../scripts/skills-publish') as {
  build: () => { units: Built[]; drafts: Built[] };
  readSources: () => Source[];
  lessonFiles: () => Map<string, string>;
  spokenLines: (source: Source, voices: unknown) => unknown[];
  readVoices: () => unknown;
  lessonSentences: (file: string) => Set<string>;
  normSentence: (s: string) => string;
};

const { units, drafts } = build();
const all = [...units, ...drafts];

describe('"Use it" content', () => {
  it('has at least one unit', () => {
    expect(all.length).toBeGreaterThan(0);
  });

  it.each(all.map((u) => [u.unit.id, u] as const))('%s loads in the app exactly as published', (_id, u) => {
    expect(parseSkillsUnit(u.unit)).toEqual(u.unit);
  });

  it.each(all.map((u) => [u.unit.id, u] as const))('%s asks each question once, never opens with a verdict', (_id, u) => {
    const unit = parseSkillsUnit(u.unit)!;
    const qs = gradedQuestions(unit);
    expect(new Set(qs.map((q) => q.prompt)).size).toBe(qs.length);
    for (const q of qs) expect(q.explanation).not.toMatch(/^(correct|incorrect|right|wrong|yes|no)\b/i);
  });

  it.each(all.map((u) => [u.unit.id, u] as const))('%s: every model answer meets its own requirements', (_id, u) => {
    const unit = parseSkillsUnit(u.unit)!;
    const tasks = [
      ...unit.speak.prompts.map((p) => ({ where: p.prompt, result: checkAnswer(p.model, p.requirements) })),
      { where: unit.write.task.prompt, result: checkAnswer(unit.write.task.model, unit.write.task.requirements, { sentences: unit.write.task.sentences }) },
    ];
    for (const { where, result } of tasks) {
      const missing = result.requirements.filter((r) => !r.met).map((r) => r.label);
      expect({ where, missing, sentences: result.sentences?.ok ?? true }).toEqual({ where, missing: [], sentences: true });
    }
    // An empty answer meets nothing.
    expect(checkAnswer('', unit.write.task.requirements).allMet).toBe(false);
  });

  it('names a voice for every speaker', () => {
    const voices = readVoices();
    for (const source of readSources()) expect(() => spokenLines(source, voices)).not.toThrow();
  });

  it('never copies a sentence from its lesson', () => {
    const lessons = lessonFiles();
    for (const source of readSources()) {
      const lesson = lessonSentences(lessons.get(source.id)!);
      const unit = parseSkillsUnit(all.find((u) => u.unit.id === source.id)!.unit)!;
      const texts = [
        ...unit.read.text.split(/(?<=[.!?])\s+/),
        ...unit.listen.lines.map((l) => l.text),
        ...unit.speak.prompts.map((p) => p.model),
        unit.write.task.model,
      ];
      const copied = texts.filter((t) => t.split(' ').length >= 5 && lesson.has(normSentence(t)));
      expect({ unit: source.id, copied }).toEqual({ unit: source.id, copied: [] });
    }
  });
});
