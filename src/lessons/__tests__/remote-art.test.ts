import { describe, expect, it } from '@jest/globals';

import { ART_HASH } from '../art-manifest';
import { artUrlsForTopics, lessonArtUrls, prefetchArt, resetPrefetchForTests, topicsFrom } from '../art-prefetch';
import { LESSON_VISUALS, type LessonArt, type LessonVisuals } from '../presentation';
import { ART_BASE_URL, remoteArt, remoteArtUrl } from '../remote-art';

const publish: {
  lessonArt(): { key: string; hash: string }[];
  remotePath(key: string, hash: string): string;
  strayBundledArt(): string[];
  BUNDLED_LESSONS: string[];
} = require('../../../scripts/art-publish');

/** Every picture a lesson shows, with where it sits. */
function allArt(): { lesson: string; art: LessonArt }[] {
  return Object.entries(LESSON_VISUALS).flatMap(([lesson, v]) => {
    const arts: (LessonArt | null | undefined)[] = [
      ...Object.values(v.pages).flatMap((p) => [p.art, ...(p.sentenceArt ?? [])]),
      ...Object.values(v.exampleArt ?? {}).flat(),
      ...Object.values(v.comparisonArt ?? {}).flat(),
      v.resultArt,
    ];
    return arts.filter((a): a is LessonArt => Boolean(a)).map((art) => ({ lesson, art }));
  });
}

describe('lesson pictures from the CDN', () => {
  it('bundles only the starter lesson; every other picture is a published CDN URL', () => {
    for (const { lesson, art } of allArt()) {
      if (publish.BUNDLED_LESSONS.includes(lesson)) {
        expect(JSON.stringify(art.source)).not.toMatch(/https?:/);
        continue;
      }
      const uri = (art.source as { uri: string }).uri;
      expect(uri).toMatch(new RegExp(`^${ART_BASE_URL.replace(/[.]/g, '\\.')}/lessons/[^/]+/[^/]+\\.[0-9a-f]{8}\\.webp$`));
    }
  });

  it('has no bundled lesson-art require outside the starter lesson', () => {
    expect(publish.strayBundledArt()).toEqual([]);
  });

  it('art-manifest.ts matches the pictures on disk (run `npm run art:publish` after changing art)', () => {
    const onDisk = Object.fromEntries(publish.lessonArt().map((a) => [a.key, a.hash]));
    expect(ART_HASH).toEqual(onDisk);
  });

  it('builds the same URL as the publish script', () => {
    const key = Object.keys(ART_HASH)[0];
    expect(remoteArtUrl(key, 'https://cdn.example')).toBe(`https://cdn.example/${publish.remotePath(key, ART_HASH[key])}`);
    expect(remoteArt(key)).toEqual({ uri: remoteArtUrl(key) });
    expect(() => remoteArtUrl('9-9-9/nope.webp')).toThrow(/art:publish/);
  });
});

describe('art prefetch', () => {
  const art = (uri: string): LessonArt => ({ source: { uri }, aspect: 1, label: uri });
  const visuals: LessonVisuals = {
    pages: { P1: { art: art('https://x/a.webp'), sentenceArt: [art('https://x/b.webp')] }, P2: { art: { source: 7 as never, aspect: 1, label: 'bundled' } } },
    exampleArt: { e: [art('https://x/c.webp'), null] },
    comparisonArt: { c: [null, art('https://x/d.webp')] },
    resultArt: art('https://x/a.webp'),
  };

  it('collects every remote picture of a lesson once, skipping bundled ones', () => {
    expect(lessonArtUrls(visuals).sort()).toEqual(['https://x/a.webp', 'https://x/b.webp', 'https://x/c.webp', 'https://x/d.webp']);
    expect(lessonArtUrls(undefined)).toEqual([]);
  });

  it('takes the lesson and the next ones on the path; the bundled first lesson has nothing to fetch', () => {
    expect(topicsFrom('s1.1.01', 2)).toEqual(['s1.1.01', 's1.1.02', 's1.1.03']);
    expect(topicsFrom('nope', 2)).toEqual([]);
    expect(artUrlsForTopics(['s1.1.01'])).toEqual([]);
    expect(artUrlsForTopics(['s1.1.02']).length).toBeGreaterThan(0);
  });

  it('fetches each lesson once per session, and retries one that failed', async () => {
    resetPrefetchForTests();
    const calls: string[][] = [];
    let ok = false;
    const fake = async (urls: string[]) => (calls.push(urls), ok);
    prefetchArt(['s1.1.01', 's1.1.02'], fake);
    await new Promise((r) => setTimeout(r, 0));
    expect(calls).toHaveLength(1); // s1.1.01 is bundled
    ok = true;
    prefetchArt(['s1.1.02'], fake);
    await new Promise((r) => setTimeout(r, 0));
    prefetchArt(['s1.1.02'], fake);
    await new Promise((r) => setTimeout(r, 0));
    expect(calls).toHaveLength(2); // retried once after failing, then never again
  });
});
