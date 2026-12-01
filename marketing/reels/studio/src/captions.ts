// Splits a spoken line into short caption phrases, subtitle-style, so a caption never grows past two lines.

export type Chunk = { words: string[]; start: number; end: number };

/**
 * Greedy split: a phrase ends when the next word would pass `max` characters, or after . ? ! once the phrase
 * is at least `min` characters long. start/end are fractions (0…1) of the line's characters, used to pick the
 * phrase being spoken from the audio progress.
 */
export function chunkLine(line: string, max = 34, min = 12): Chunk[] {
  const words = line.split(/\s+/).filter(Boolean);
  const total = words.reduce((n, w) => n + w.length + 1, 0) || 1;
  const chunks: Chunk[] = [];
  let cur: string[] = [];
  let len = 0;
  let pos = 0;
  let start = 0;
  const flush = () => {
    if (!cur.length) return;
    chunks.push({ words: cur, start: start / total, end: pos / total });
    cur = [];
    len = 0;
    start = pos;
  };
  for (const w of words) {
    if (cur.length && len + 1 + w.length > max) flush();
    cur.push(w);
    len += (len ? 1 : 0) + w.length;
    pos += w.length + 1;
    if (/[.?!…]["'”’]?$/.test(w) && len >= min) flush();
  }
  flush();
  return chunks;
}

/** The phrase being spoken at `progress` (0…1 of the line). */
export function chunkAt(chunks: Chunk[], progress: number): number {
  const i = chunks.findIndex((c) => progress < c.end);
  return i < 0 ? chunks.length - 1 : i;
}
