import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FPS, MIN_S, TALL, WIDE, beatAt, phoneH, screenPoint, timeline, view } from '../src/explainer/layout.ts';
import { PHONE } from '../src/store/slides.ts';
import { loadScript, scriptProblems } from './explainer.ts';
import { loadSlides } from './store.ts';

const script = loadScript();
const slides = loadSlides();

test('explainer: script is valid, starts with the hook, ends on the end card, uses every slide once', () => {
  assert.deepEqual(scriptProblems(script, slides), []);
  assert.equal((script.beats[0] as { kind?: string }).kind, 'hook');
  assert.equal((script.beats.at(-1) as { kind?: string }).kind, 'end');
  const used = script.beats.flatMap((b) => ('slide' in b ? [b.slide] : []));
  assert.deepEqual([...used].sort((a, b) => a - b), slides.map((_, i) => i + 1));
});

test('explainer: scriptProblems catches bad points and policy words', () => {
  const bad = { voice: 'June' as const, beats: [{ slide: 9, say: 'x', tap: { x: 5000, y: 10, at: 0.2 } }, { kind: 'end' as const, say: 'x', caption: 'The best app', sub: 's', accent: 'mint' as const }] };
  const p = scriptProblems(bad, slides);
  assert.ok(p.some((m) => m.includes('no slide 9')));
  assert.ok(p.some((m) => m.includes('tap outside')));
  assert.ok(p.some((m) => m.includes('store-policy')));
  assert.ok(p.some((m) => m.includes('hook')));
});

test('explainer: timeline gives every beat its line plus a lead and hold, with minimums', () => {
  const { slots, total } = timeline([{ kind: 'hook', seconds: 1 }, { kind: 'screen', seconds: 3 }, { kind: 'end', seconds: 1 }]);
  assert.equal(slots[0].frames, Math.round(MIN_S.hook * FPS));
  assert.equal(slots[1].from, slots[0].frames);
  assert.ok(slots[1].frames >= slots[1].voiceAt + slots[1].voiceFrames);
  assert.equal(total, slots[2].from + slots[2].frames);
  assert.equal(beatAt(slots, slots[1].from), 1);
  assert.equal(beatAt(slots, slots[1].from - 1), 0);
});

test('explainer: a 10-line script lands between 30 and 45 s at typical line lengths', () => {
  const secs = script.beats.map((b) => b.say.split(/\s+/).length / 2.6);
  const { total } = timeline(script.beats.map((b, i) => ({ kind: 'slide' in b ? 'screen' : b.kind, seconds: secs[i] })));
  assert.ok(total / FPS >= 30 && total / FPS <= 45, `${(total / FPS).toFixed(1)} s`);
});

test('explainer: pan-and-zoom always covers the screen and brings the focus toward the centre', () => {
  const W = PHONE.screenW;
  const H = (W * 2400) / 1080;
  for (const b of script.beats) {
    if (!('slide' in b) || !b.focus) continue;
    for (const p of [0, 0.3, 0.7, 1]) {
      const v = view(b.focus, p, 1080, 2400);
      assert.ok(v.tx <= 0 && v.ty <= 0, 'no gap at the top/left');
      assert.ok(v.tx + W * v.z >= W - 0.01 && v.ty + H * v.z >= H - 0.01, 'no gap at the bottom/right');
    }
    const start = screenPoint(b.focus, view(b.focus, 0, 1080, 2400), 1080);
    const end = screenPoint(b.focus, view(b.focus, 1, 1080, 2400), 1080);
    assert.ok(Math.abs(end.y - H / 2) <= Math.abs(start.y - H / 2) + 0.01);
  }
});

test('explainer: the phone fits each stage, and the wide caption sits beside it', () => {
  const h = phoneH(1080, 2400);
  assert.ok(WIDE.phone.y + h * WIDE.phone.k <= WIDE.h, 'wide phone inside the frame');
  assert.ok(WIDE.phone.x + (PHONE.screenW + 2 * PHONE.bezel) * WIDE.phone.k < WIDE.text.x, 'caption clear of the phone');
  assert.ok(TALL.phone.y > 400 && TALL.phone.y < TALL.h * 0.3);
  assert.ok(TALL.phone.y + h * TALL.phone.k <= TALL.h - 48, 'tall phone ends at least 48 px above the frame bottom');
  assert.ok(WIDE.phone.y + h * WIDE.phone.k <= WIDE.h - 16, 'wide phone keeps its bottom bezel in frame');
});

test('explainer: voiced with the paid Play Store key', async () => {
  const { readFileSync } = await import('node:fs');
  assert.match(readFileSync(new URL('./explainer.ts', import.meta.url), 'utf8'), /synthesize\([^)]*'playstore'\)/);
});

test('brand: no marketing source uses the discontinued Learn wordmark', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const path = await import('node:path');
  const studio = path.join(import.meta.dirname, '..');
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : /\.(ts|tsx)$/.test(e.name) && !e.name.endsWith('.test.ts') ? [path.join(dir, e.name)] : []));
  const offenders = [...files(path.join(studio, 'src')), ...files(path.join(studio, 'pipeline'))].filter((f) => /\b(logo-wordmark|splash-brand)\.png\b/.test(readFileSync(f, 'utf8').replace(/\/\/.*$/gm, '')));
  assert.deepEqual(offenders, []);
});

test('brand: BitbyBit is discontinued; creatives use the Kuhedu "Learn" logo and "Grammar Made Easy by Kuhedu"', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const path = await import('node:path');
  const studio = path.join(import.meta.dirname, '..');
  const creatives = path.join(studio, '..', '..', 'creatives');
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : /\.(ts|tsx)$/.test(e.name) && !e.name.endsWith('.test.ts') ? [path.join(dir, e.name)] : []));
  const sources = [...files(path.join(studio, 'src')), ...files(path.join(studio, 'pipeline')), path.join(creatives, 'play-store', 'slides.json'), path.join(creatives, 'explainer', 'script.json')];
  const offenders = sources.filter((f) => /\bapp-logo\.png\b|bit ?by ?bit/i.test(readFileSync(f, 'utf8').replace(/\/\/.*$/gm, '')));
  assert.deepEqual(offenders.map((f) => path.relative(studio, f)), []);
  const script = JSON.parse(readFileSync(path.join(creatives, 'explainer', 'script.json'), 'utf8'));
  assert.equal(script.beats.at(-1).sub, 'Grammar Made Easy by Kuhedu');
});
