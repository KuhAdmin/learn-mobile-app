/**
 * The "Use it" score: questions marked right, plus the open tasks the app checked itself (a spoken answer
 * turned into text or typed where the phone has no speech to text, the written task). An outcome not checked
 * by the app (\`auto: false\`, only in results saved by older versions) isn't counted. Pure, so it's unit tested.
 */
import { grade, type Answer } from '@/lessons/answers';

import type { SkillName } from './flow';
import type { SkillsUnit } from './schema';

/** How an open task ended: checked by the app (`auto`) or by the learner, and whether it met every requirement. */
export interface TaskOutcome {
  auto: boolean;
  met: boolean;
}

export interface SkillScore {
  skill: SkillName;
  correct: number;
  total: number;
}

export function unitScore(
  unit: SkillsUnit,
  answers: Record<string, Answer>,
  speak: Record<number, TaskOutcome>,
  write: TaskOutcome | null,
): { skills: SkillScore[]; correct: number; total: number } {
  const marked = (qs: SkillsUnit['read']['questions']) => qs.filter((q) => grade(q, answers[q.id]) === true).length;
  const spoken = Object.values(speak).filter((o) => o.auto);
  const skills: SkillScore[] = [
    { skill: 'read', correct: marked(unit.read.questions), total: unit.read.questions.length },
    { skill: 'listen', correct: marked(unit.listen.questions), total: unit.listen.questions.length },
    { skill: 'speak', correct: spoken.filter((o) => o.met).length, total: spoken.length },
    {
      skill: 'write',
      correct: marked(unit.write.questions) + (write?.auto && write.met ? 1 : 0),
      total: unit.write.questions.length + (write?.auto ? 1 : 0),
    },
  ];
  return {
    skills,
    correct: skills.reduce((n, s) => n + s.correct, 0),
    total: skills.reduce((n, s) => n + s.total, 0),
  };
}
