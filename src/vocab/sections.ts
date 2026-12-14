/**
 * Words-tab sections. Their titles, icons and order come from the content (`content/vocab/_sections.json`,
 * published in the index), so a section can be added, renamed or re-iconed without an app release.
 *
 * Pure, so it's unit tested. A set whose section is missing or unknown (an index published before sections
 * existed, or a bad upload) is grouped by its kind instead, so a set is never hidden by a section mistake.
 */
import type { VocabIndex, VocabIndexEntry, VocabKind } from './schema';

/** Section headings for sets without a usable `section`, by kind (the original Words-tab headings). */
export const KIND_SECTIONS: Record<VocabKind, { title: string; icon: string }> = {
  right_word: { title: 'The right word', icon: 'book-alphabet' },
  upgrade: { title: 'Say it better', icon: 'auto-fix' },
  dialogue: { title: 'Conversations', icon: 'forum-outline' },
};

/** Shown when a section names an icon this app's icon font doesn't have. */
export const FALLBACK_SECTION_ICON = 'shape-outline';

export interface SetGroup {
  key: string;
  title: string;
  subtitle?: string;
  /** An icon name that `hasIcon` accepted, or the fallback. */
  icon: string;
  sets: VocabIndexEntry[];
}

/**
 * The index's sets grouped for display: the index's sections in their order (empty ones hidden), each with
 * its sets in index order, then fallback groups by kind for sets that name no known section.
 */
export function groupSets(index: Pick<VocabIndex, 'sections' | 'sets'>, hasIcon: (name: string) => boolean): SetGroup[] {
  const icon = (name: string | undefined) => (name && hasIcon(name) ? name : FALLBACK_SECTION_ICON);
  const known = new Set(index.sections.map((s) => s.id));
  const groups: SetGroup[] = index.sections.map((s) => ({
    key: `section:${s.id}`,
    title: s.title,
    ...(s.subtitle ? { subtitle: s.subtitle } : {}),
    icon: icon(s.icon),
    sets: index.sets.filter((e) => e.section === s.id),
  }));
  // Fallback groups always come after the sections, in a fixed kind order.
  const homeless = index.sets.filter((e) => !e.section || !known.has(e.section));
  for (const kind of Object.keys(KIND_SECTIONS) as VocabKind[])
    groups.push({ key: `kind:${kind}`, title: KIND_SECTIONS[kind].title, icon: icon(KIND_SECTIONS[kind].icon), sets: homeless.filter((e) => e.kind === kind) });
  return groups.filter((g) => g.sets.length);
}
