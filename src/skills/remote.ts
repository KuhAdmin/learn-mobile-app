/**
 * "Use it" units from the CDN: the same bucket and base URL as lesson pictures and vocabulary.
 *
 * - `skills/index.v1.json`: which lessons have a unit; the only file that changes (cached 5 minutes).
 * - `skills/units/<topic>.<hash>.json`: one unit, named by content hash, so it never changes once published.
 * - `skills/audio/<hash>.mp3`: recordings, named by a hash of text and voice; streamed when played.
 *
 * Nothing here throws: a failed download returns null and the app keeps what it saved before.
 */
import { ART_BASE_URL } from '@/lessons/remote-art';

import { parseSkillsIndex, parseSkillsUnit, type AudioSrc, type SkillsIndex, type SkillsIndexEntry, type SkillsUnit } from './schema';

const TIMEOUT_MS = 10_000;

export const skillsIndexUrl = (base: string = ART_BASE_URL) => `${base}/skills/index.v1.json`;
export const skillsUnitUrl = (entry: Pick<SkillsIndexEntry, 'id' | 'hash'>, base: string = ART_BASE_URL) =>
  `${base}/skills/units/${entry.id}.${entry.hash}.json`;
export const skillsAudioUrl = (src: AudioSrc, base: string = ART_BASE_URL) => `${base}/${src}`;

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

export async function fetchSkillsIndex(): Promise<SkillsIndex | null> {
  return parseSkillsIndex(await getJSON(skillsIndexUrl()));
}

/** The unit the entry points to, or null. A unit whose id doesn't match its entry is rejected. */
export async function fetchSkillsUnit(entry: SkillsIndexEntry): Promise<SkillsUnit | null> {
  const unit = parseSkillsUnit(await getJSON(skillsUnitUrl(entry)));
  return unit && unit.id === entry.id ? unit : null;
}
