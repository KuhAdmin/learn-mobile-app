/**
 * Vocabulary from the CDN: the same bucket and base URL as lesson pictures (`remote-art.ts`).
 *
 * - `vocab/index.v1.json`: the list of sets; the only file that changes (cached 5 minutes).
 * - `vocab/sets/<id>.<hash>.json`: one set, named by content hash, so it never changes once published.
 * - `vocab/art/<set>/<name>.<hash>.webp`: pictures, cached on disk by expo-image like lesson art.
 *
 * Nothing here throws: a failed download returns null and the app keeps what it saved before.
 */
import { Image } from 'expo-image';

import { ART_BASE_URL } from '@/lessons/remote-art';

import { parseVocabIndex, parseVocabSet, type VocabIndex, type VocabIndexEntry, type VocabSet } from './schema';

const TIMEOUT_MS = 10_000;

export const vocabIndexUrl = (base: string = ART_BASE_URL) => `${base}/vocab/index.v1.json`;
export const vocabSetUrl = (entry: Pick<VocabIndexEntry, 'id' | 'hash'>, base: string = ART_BASE_URL) =>
  `${base}/vocab/sets/${entry.id}.${entry.hash}.json`;
export const vocabArtUrl = (src: string, base: string = ART_BASE_URL) => `${base}/${src}`;

async function getJSON(url: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    return res.ok ? await res.json() : null;
  } catch {
    return null; // offline, timed out, or not JSON
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchVocabIndex(): Promise<VocabIndex | null> {
  return parseVocabIndex(await getJSON(vocabIndexUrl()));
}

/** The set the entry points to, or null. A set whose id doesn't match its entry is rejected. */
export async function fetchVocabSet(entry: VocabIndexEntry): Promise<VocabSet | null> {
  const set = parseVocabSet(await getJSON(vocabSetUrl(entry)));
  return set && set.id === entry.id && set.kind === entry.kind ? set : null;
}

/** Every picture URL in a set. */
export function vocabSetArtUrls(set: VocabSet): string[] {
  const urls: string[] = [];
  for (const item of set.items) if ('art' in item && item.art) urls.push(vocabArtUrl(item.art.src));
  return urls;
}

/** Saves a set's pictures to the disk cache, so it shows them offline later. Fire and forget. */
export function prefetchVocabArt(set: VocabSet): void {
  const urls = vocabSetArtUrls(set);
  if (urls.length) Image.prefetch(urls, 'disk').catch(() => {});
}
