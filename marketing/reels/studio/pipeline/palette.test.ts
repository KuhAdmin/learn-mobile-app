// The reels and creatives use the app's own colours, not the logo's lavender and purple.   npm test
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const SRC = path.join(import.meta.dirname, '..', 'src');
const APP_TOKENS = path.join(import.meta.dirname, '..', '..', '..', '..', 'src', 'theme', 'tokens.ts');
/** Logo colours the reels used before 2026-12-02. */
const RETIRED = ['#6B3FD6', '#4A2A9E', '#F0F2FD', '#E3E6FA', '#B9A6F3', '#E9E1FF', '#7E66D9', '#E6E3F7'];
/** App colours outside tokens.ts: wrong answer (QuizViews), completed path node (TopicNode), art outline. */
const APP_EXTRAS = ['#D9694F', '#1F7A6F', '#2A2A35', '#DCEEF1'];

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(dir, e.name)] : []));

test('palette: no retired logo lavender/purple anywhere in the studio', () => {
  for (const f of files(SRC)) {
    const s = readFileSync(f, 'utf8').toUpperCase();
    for (const hex of RETIRED) assert.ok(!s.includes(hex), `${path.relative(SRC, f)} still uses ${hex}`);
  }
});

test('palette: every reel theme colour comes from the app', () => {
  const app = new Set([...readFileSync(APP_TOKENS, 'utf8').toUpperCase().matchAll(/#[0-9A-F]{6}/g)].map((m) => m[0]).concat(APP_EXTRAS));
  const theme = readFileSync(path.join(SRC, 'theme.ts'), 'utf8').toUpperCase();
  const used = [...theme.matchAll(/#[0-9A-F]{6}/g)].map((m) => m[0]);
  assert.ok(used.length >= 10);
  for (const hex of used) assert.ok(app.has(hex), `theme.ts ${hex} is not an app colour`);
});
