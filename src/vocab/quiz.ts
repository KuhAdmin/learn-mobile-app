/**
 * The Quick Check at the end of a vocabulary set. Pure and deterministic: the same set always gives the
 * same questions (the player shuffles their options on screen, `option-order.ts`).
 *
 * A set's authored `questions` are used as they are. Otherwise the check is built from the items, and only
 * in ways with a single right answer:
 * - right_word: match each sentence to its word (one-to-one, so near-synonyms can't both fit), plus
 *   "which word means …" for items with a meaning;
 * - upgrade: pick the better of the two lines;
 * - dialogue: pick the right reply for each line that has a common wrong one.
 */
import type { Question } from '@/lessons/model';

import type { RightWordItem, VocabSet } from './schema';

/** Most questions in one check. */
export const QUIZ_MAX = 6;
/** Most sentences in one matching question (more doesn't fit on a phone screen). */
const MATCH_MAX = 5;

/** `count` indices spread evenly over `0..n-1`, in order. */
export function spread(n: number, count: number): number[] {
  if (n <= count) return Array.from({ length: n }, (_, i) => i);
  return Array.from({ length: count }, (_, i) => Math.floor((i * n) / count));
}

const quote = (s: string) => `“${s.trim()}”`;

/** "The flag is fluttering." → "The flag is _____." (the first occurrence, any case). */
export function blankOut(sentence: string, word: string): string {
  const at = sentence.toLowerCase().indexOf(word.toLowerCase());
  return at < 0 ? sentence : `${sentence.slice(0, at)}_____${sentence.slice(at + word.length)}`;
}

/**
 * Items split into matching questions of up to `MATCH_MAX`, in order, with no word twice in one question.
 * Matching is graded on exact pairs, so two "wedge" tiles in one question would mark a right answer wrong:
 * an item whose word is already in the current question waits for the next one.
 */
export function matchGroups<T extends { word: string }>(items: readonly T[], max: number = MATCH_MAX): T[][] {
  const groups: T[][] = [];
  let rest = [...items];
  while (rest.length) {
    const group: T[] = [];
    const words = new Set<string>();
    const later: T[] = [];
    for (const item of rest) {
      const w = item.word.trim().toLowerCase();
      if (group.length < max && !words.has(w)) {
        group.push(item);
        words.add(w);
      } else later.push(item);
    }
    groups.push(group);
    rest = later;
  }
  return groups;
}

function rightWordQuestions(set: Extract<VocabSet, { kind: 'right_word' }>): Question[] {
  const out: Question[] = [];
  const items = set.items;
  for (const [g, group] of matchGroups(items).entries()) {
    if (group.length < 2) break;
    out.push({
      id: `${set.id}:match${g + 1}`,
      type: 'match_the_pair',
      prompt: set.insteadOf
        ? `Match each sentence with the word that replaces ${quote(set.insteadOf)}.`
        : 'Match each sentence with its word.',
      explanation: group.map((i) => i.sentence).join(' '),
      left: group.map((i, n) => ({ id: `l${n}`, text: blankOut(i.sentence, i.word) })),
      right: group.map((i, n) => ({ id: `r${n}`, text: i.word })),
      pairs: Object.fromEntries(group.map((_, n) => [`l${n}`, `r${n}`])),
    });
  }
  const withMeaning = items.filter((i): i is RightWordItem & { meaning: string } => !!i.meaning);
  const words = [...new Set(items.map((i) => i.word.toLowerCase()))];
  for (const n of spread(withMeaning.length, Math.max(0, QUIZ_MAX - out.length))) {
    const item = withMeaning[n];
    // The right word plus up to three others from the set.
    const others = words.filter((w) => w !== item.word.toLowerCase());
    const picks = spread(others.length, 3).map((i) => others[i]);
    out.push({
      id: `${set.id}:meaning${n + 1}`,
      type: 'multiple_choice',
      prompt: `Which word means ${quote(item.meaning)}?`,
      explanation: `${quote(item.word)}: ${item.sentence}`,
      options: [item.word.toLowerCase(), ...picks].map((text, i) => ({ id: `o${i}`, text })),
      correctIds: ['o0'],
    });
  }
  return out;
}

function upgradeQuestions(set: Extract<VocabSet, { kind: 'upgrade' }>): Question[] {
  return spread(set.items.length, QUIZ_MAX).map((n) => {
    const item = set.items[n];
    return {
      id: `${set.id}:pick${n + 1}`,
      type: 'multiple_choice',
      prompt: item.context ? `${quote(item.context)} Which reply fits best?` : (set.quizPrompt ?? 'Which sounds more natural?'),
      explanation: item.why ?? `${quote(item.to)} is the natural way to say it.`,
      options: [
        { id: 'better', text: item.to },
        { id: 'plain', text: item.from },
      ],
      correctIds: ['better'],
    };
  });
}

function dialogueQuestions(set: Extract<VocabSet, { kind: 'dialogue' }>): Question[] {
  const out: Question[] = [];
  set.items.forEach((d, di) =>
    d.lines.forEach((line, li) => {
      const prev = d.lines[li - 1];
      if (!line.wrong || !prev) return;
      out.push({
        id: `${set.id}:reply${di + 1}-${li + 1}`,
        type: 'multiple_choice',
        prompt: `${prev.speaker}: ${quote(prev.text)} What should ${line.speaker} reply?`,
        explanation: line.note ?? `${quote(line.text)} is the right reply here.`,
        options: [
          { id: 'right', text: line.text },
          { id: 'wrong', text: line.wrong },
        ],
        correctIds: ['right'],
      });
    }),
  );
  return spread(out.length, QUIZ_MAX).map((i) => out[i]);
}

/** The set's Quick Check questions (empty when there's nothing to check). */
export function quizFor(set: VocabSet): Question[] {
  if (set.questions?.length) return set.questions;
  switch (set.kind) {
    case 'right_word':
      return rightWordQuestions(set);
    case 'upgrade':
      return upgradeQuestions(set);
    case 'dialogue':
      return dialogueQuestions(set);
  }
}
