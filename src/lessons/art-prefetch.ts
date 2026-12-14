/**
 * Downloads lesson pictures ahead of time, so a learner going through the path in order never waits for one.
 * expo-image keeps them on disk; the pictures themselves come from the CDN (see `remote-art.ts`).
 *   - When a lesson opens: its own pictures, then the next lessons on the path (`LESSONS_AHEAD`).
 *   - When the Learn tab shows: the current lesson and the one after it.
 * Fire-and-forget: a failed prefetch is retried next time; the lesson still loads its pictures on demand.
 */
import { Image, type ImageSource } from 'expo-image';

import { ALL_TOPICS, findTopic } from '@/learning-path/progression';

import { LESSON_VISUALS, type LessonArt, type LessonVisuals } from './presentation';
import { curriculumTopicId } from './registry';

/** How many lessons after the open one get their pictures fetched. */
export const LESSONS_AHEAD = 2;

/** Path topic id (`s1.2.01`) → content topic id (`1-2-1`) for every lesson with pictures. */
const CONTENT_ID: ReadonlyMap<string, string> = new Map(
  Object.keys(LESSON_VISUALS).flatMap((contentId) => {
    const topicId = curriculumTopicId(contentId);
    return topicId ? [[topicId, contentId] as const] : [];
  }),
);

const remoteUri = (art: LessonArt | null | undefined): string[] => {
  const s = art?.source as ImageSource | number | undefined;
  return s && typeof s === 'object' && typeof s.uri === 'string' && /^https?:/.test(s.uri) ? [s.uri] : [];
};

/** Every remote picture URL a lesson shows (page art, sentence art, example art, comparison art, result art). */
export function lessonArtUrls(visuals: LessonVisuals | undefined): string[] {
  if (!visuals) return [];
  const urls = [
    ...Object.values(visuals.pages).flatMap((p) => [...remoteUri(p.art), ...(p.sentenceArt ?? []).flatMap(remoteUri)]),
    ...Object.values(visuals.exampleArt ?? {}).flatMap((arts) => arts.flatMap(remoteUri)),
    ...Object.values(visuals.comparisonArt ?? {}).flatMap((arts) => arts.flatMap(remoteUri)),
    ...remoteUri(visuals.resultArt),
  ];
  return [...new Set(urls)];
}

/** The topic itself and the `ahead` topics after it on the path. */
export function topicsFrom(topicId: string, ahead: number): string[] {
  const ref = findTopic(topicId);
  if (!ref) return [];
  return ALL_TOPICS.slice(ref.index, ref.index + 1 + ahead).map((r) => r.topic.id);
}

/** URLs to fetch for these path topics (bundled lessons have none). */
export function artUrlsForTopics(topicIds: readonly string[]): string[] {
  return [...new Set(topicIds.flatMap((id) => lessonArtUrls(LESSON_VISUALS[CONTENT_ID.get(id) ?? ''])))];
}

const done = new Set<string>();
const inFlight = new Set<string>();

/** Fetches the pictures of these topics once per app session (a failed attempt is retried on the next call). */
export function prefetchArt(topicIds: readonly string[], prefetch: (urls: string[]) => Promise<boolean> = (u) => Image.prefetch(u, 'disk')): void {
  for (const id of topicIds) {
    if (done.has(id) || inFlight.has(id)) continue;
    const urls = artUrlsForTopics([id]);
    if (!urls.length) {
      done.add(id);
      continue;
    }
    inFlight.add(id);
    prefetch(urls)
      .then((ok) => ok && done.add(id))
      .catch(() => {})
      .finally(() => inFlight.delete(id));
  }
}

/** Test helper: forget what was fetched. */
export function resetPrefetchForTests(): void {
  done.clear();
  inFlight.clear();
}
