/**
 * The order of screens in a "Use it" unit: read → listen → speak → write, then the result. Pure, so it's
 * unit tested; `src/app/use-it/[topicId].tsx` renders one step at a time.
 */
import type { Question } from '@/lessons/model';

import type { SkillsUnit } from './schema';

export type SkillName = 'read' | 'listen' | 'speak' | 'write';

export const SKILLS: readonly { skill: SkillName; label: string; icon: string }[] = [
  { skill: 'read', label: 'Read', icon: 'book-open-page-variant-outline' },
  { skill: 'listen', label: 'Listen', icon: 'headphones' },
  { skill: 'speak', label: 'Speak', icon: 'microphone-outline' },
  { skill: 'write', label: 'Write', icon: 'pencil-outline' },
];

/** Key of the read-aloud outcome among the speaking outcomes (the prompts are 0, 1, …). */
export const READ_ALOUD = -1;

export type Step =
  | { kind: 'intro' }
  | { kind: 'text'; skill: 'read' | 'listen' }
  | { kind: 'question'; skill: 'read' | 'listen' | 'write'; question: Question; number: number; of: number }
  /** Read the Read passage aloud: the first Speak step. */
  | { kind: 'readAloud'; of: number }
  | { kind: 'speak'; index: number; number: number; of: number }
  | { kind: 'freeWrite' }
  | { kind: 'result' };

const questionSteps = (skill: 'read' | 'listen' | 'write', qs: Question[]): Step[] =>
  qs.map((question, i) => ({ kind: 'question', skill, question, number: i + 1, of: qs.length }));

export function unitSteps(unit: SkillsUnit): Step[] {
  return [
    { kind: 'intro' },
    { kind: 'text', skill: 'read' },
    ...questionSteps('read', unit.read.questions),
    { kind: 'text', skill: 'listen' },
    ...questionSteps('listen', unit.listen.questions),
    { kind: 'readAloud', of: unit.speak.prompts.length + 1 },
    ...unit.speak.prompts.map((_, index): Step => ({ kind: 'speak', index, number: index + 2, of: unit.speak.prompts.length + 1 })),
    ...questionSteps('write', unit.write.questions),
    { kind: 'freeWrite' },
    { kind: 'result' },
  ];
}

/** Which of the four skills a step belongs to (none for the intro and result). */
export function stepSkill(step: Step): SkillName | null {
  switch (step.kind) {
    case 'text':
    case 'question':
      return step.skill;
    case 'readAloud':
    case 'speak':
      return 'speak';
    case 'freeWrite':
      return 'write';
    default:
      return null;
  }
}
