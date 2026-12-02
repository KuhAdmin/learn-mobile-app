import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { PLATFORMS, followHeight, handleLabels, normaliseHandle, socialFrom } from '../src/brand/social.ts';
import { SOCIAL_ENV, loadSocial } from './social.ts';

test('social: usernames are cleaned from @handles and pasted profile URLs', () => {
  assert.equal(normaliseHandle('@learngrammar'), 'learngrammar');
  assert.equal(normaliseHandle('  learngrammar  '), 'learngrammar');
  assert.equal(normaliseHandle('https://www.instagram.com/learngrammar/'), 'learngrammar');
  assert.equal(normaliseHandle('youtube.com/@learngrammar'), 'learngrammar');
  assert.equal(normaliseHandle('https://www.linkedin.com/company/kuhedu/'), 'kuhedu');
  assert.equal(normaliseHandle('https://x.com/learngrammar?s=21'), 'learngrammar');
  assert.equal(normaliseHandle(''), '');
  assert.equal(normaliseHandle(undefined), '');
});

test('social: only filled-in platforms, always in the same order', () => {
  const s = socialFrom({ SOCIAL_X: 'bb', SOCIAL_INSTAGRAM: '@aa', SOCIAL_YOUTUBE: ' ', SOCIAL_FACEBOOK: 'cc' });
  assert.deepEqual(s.map((x) => x.platform), ['instagram', 'x', 'facebook']);
  assert.deepEqual(s.map((x) => x.handle), ['aa', 'bb', 'cc']);
});

test('social: one shared handle is printed once; different handles each get a line', () => {
  assert.deepEqual(handleLabels(socialFrom({ SOCIAL_INSTAGRAM: 'learn', SOCIAL_YOUTUBE: '@Learn' })), { shared: '@learn', each: [] });
  assert.deepEqual(handleLabels(socialFrom({ SOCIAL_INSTAGRAM: 'a', SOCIAL_YOUTUBE: 'b' })).each, ['@a', '@b']);
  assert.equal(followHeight([]), 0);
  assert.ok(followHeight(socialFrom({ SOCIAL_INSTAGRAM: 'a', SOCIAL_YOUTUBE: 'b', SOCIAL_X: 'c', SOCIAL_LINKEDIN: 'd', SOCIAL_FACEBOOK: 'e' })) < 480);
});

test('social: .env.social has a slot for every platform, and loadSocial reads a file without touching process.env', () => {
  const file = readFileSync(SOCIAL_ENV, 'utf8');
  for (const p of PLATFORMS) assert.match(file, new RegExp(`^SOCIAL_${p.toUpperCase()}=`, 'm'));
  const dir = mkdtempSync(path.join(tmpdir(), 'social-'));
  const f = path.join(dir, '.env.social');
  writeFileSync(f, 'SOCIAL_YOUTUBE=@learn\nSOCIAL_INSTAGRAM=\n');
  assert.deepEqual(loadSocial(f), [{ platform: 'youtube', handle: 'learn' }]);
  assert.equal(process.env.SOCIAL_YOUTUBE, undefined);
});

test('brand: no official store-badge artwork anywhere in the studio source', () => {
  const studio = path.join(import.meta.dirname, '..');
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : /\.(ts|tsx)$/.test(e.name) && !e.name.endsWith('.test.ts') ? [path.join(dir, e.name)] : []));
  const bad = [...files(path.join(studio, 'src')), ...files(path.join(studio, 'pipeline'))].filter((f) => /google-play-badge|app-store-badge|play\.google\.com\/intl\/.*badge/i.test(readFileSync(f, 'utf8')));
  assert.deepEqual(bad, []);
});
