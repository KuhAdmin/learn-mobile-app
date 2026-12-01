// Reads a reel script (marketing/reels/scripts/R###-slug.md) into the rows the renderer needs.
// Frontmatter parsing is shared with `npm run reels:check` (scripts/reel-check.js).
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { parseScript } = require('../../../../scripts/reel-check.js') as {
  parseScript(text: string): { meta: Record<string, string>; body: string };
};

export const REELS_DIR = path.join(import.meta.dirname, '..', '..');
export const SCRIPTS_DIR = path.join(REELS_DIR, 'scripts');
export const SCENES_DIR = path.join(REELS_DIR, 'scenes');

export type Who = 'June' | 'Jay' | null;
export type Row = {
  /** Index of the beat (time range) this row belongs to. */
  beat: number;
  who: Who;
  /** The spoken line without its surrounding quotes; '' when nobody speaks. */
  line: string;
  animation: string;
  onScreen: string;
  sfx: string[];
  /** True for the end-card row (its Animation cell starts with "End card"). Other "—" rows are silent actions. */
  endCard: boolean;
};

/** Splits one markdown table row into trimmed cells, honouring escaped pipes. */
export function cells(row: string): string[] {
  const inner = row.trim().replace(/^\|/, '').replace(/\|$/, '');
  return inner.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
}

/** Removes the quotes around a spoken line: "Hi!" → Hi! (inner quotes stay). */
export function unquote(s: string): string {
  const t = s.trim();
  if (t === '—' || t === '-' || t === '') return '';
  const m = /^["“](.*)["”]$/s.exec(t);
  return (m ? m[1] : t).trim();
}

const speaker = (s: string): Who => (/^june/i.test(s) ? 'June' : /^jay/i.test(s) ? 'Jay' : null);

/** Parses the "## Beats" table. A row with a blank time cell continues the previous beat. */
export function parseBeats(body: string): Row[] {
  const start = body.indexOf('## Beats');
  if (start < 0) throw new Error('script has no "## Beats" section');
  const next = body.indexOf('\n## ', start + 1);
  const lines = body.slice(start, next < 0 ? undefined : next).split('\n').filter((l) => l.trim().startsWith('|'));
  const rows: Row[] = [];
  let beat = -1;
  for (const l of lines.slice(2)) {
    const [time, who, line, animation, onScreen, sfx] = cells(l);
    if (time) beat++;
    if (beat < 0) beat = 0;
    rows.push({
      beat,
      who: speaker(who ?? ''),
      line: speaker(who ?? '') ? unquote(line ?? '') : '',
      animation: animation ?? '',
      onScreen: onScreen ?? '',
      sfx: (sfx ?? '').split(/[,+·]/).map((s) => s.trim().toLowerCase()).filter(Boolean),
      endCard: /^end card\b/i.test((animation ?? '').trim()),
    });
  }
  return rows;
}

export type Script = { file: string; meta: Record<string, string>; rows: Row[] };

export function loadScript(id: string): Script {
  const file = readdirSync(SCRIPTS_DIR).find((f) => f.startsWith(`${id}-`) && f.endsWith('.md'));
  if (!file) throw new Error(`no script for ${id} in ${SCRIPTS_DIR}`);
  const { meta, body } = parseScript(readFileSync(path.join(SCRIPTS_DIR, file), 'utf8'));
  return { file, meta, rows: parseBeats(body) };
}

export function allScriptIds(): string[] {
  return readdirSync(SCRIPTS_DIR).filter((f) => /^R\d+-.*\.md$/.test(f)).map((f) => f.split('-')[0]).sort();
}

/** Text the voice should read: drop stage directions in brackets and asterisks. */
export function speakable(line: string): string {
  return line.replace(/\*[^*]*\*/g, ' ').replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
}
