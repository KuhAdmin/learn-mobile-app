import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { STORE_H, captionProblems, layout, runs } from '../src/store/slides.ts';
import { STORE_DIR, loadSlides, pngSize } from './store.ts';

const slides = loadSlides();

test('store: exactly 8 slides (the Play Store maximum), each with its own raw file', () => {
  assert.equal(slides.length, 8);
  assert.equal(new Set(slides.map((s) => s.raw)).size, 8);
});

test('store: captions fit in 2 lines and avoid store-policy words', () => {
  assert.deepEqual(slides.flatMap(captionProblems), []);
  assert.ok(captionProblems({ ...slides[0], caption: 'The #1 best app' }).length > 0);
  assert.ok(captionProblems({ ...slides[0], sub: 'Fluent in 30 days' }).length > 0);
});

test('store: accents alternate so neighbouring slides look different', () => {
  for (let i = 1; i < slides.length; i++) assert.notEqual(slides[i].accent, slides[i - 1].accent);
});

test('store: highlight runs', () => {
  assert.deepEqual(runs('Know *why* it is'), [{ text: 'Know ', hi: false }, { text: 'why', hi: true }, { text: ' it is', hi: false }]);
});

test('store: the phone starts below the text and well inside the canvas', () => {
  for (const s of slides) {
    const { phoneTop } = layout(s);
    assert.ok(phoneTop > 300 && phoneTop < STORE_H * 0.3, `${s.raw}: phone top ${phoneTop}`);
  }
});

for (const s of slides) {
  const file = path.join(STORE_DIR, 'raw', s.raw);
  test(`store: raw/${s.raw} is a full-screen portrait capture`, { skip: !existsSync(file) && 'not captured yet' }, () => {
    const { w, h } = pngSize(file);
    assert.ok(w >= 1080 && h / w >= 16 / 9 && h / w <= 2.3, `${w}×${h}`);
  });
}

test('store 9:16: the whole phone fits, the same size on every slide, with clear space below', async () => {
  const { BOTTOM_MARGIN, phoneScale, phoneSize, STORE_W } = await import('../src/store/slides.ts');
  const k = phoneScale(slides, 1080, 2400);
  const { w, h } = phoneSize(1080, 2400);
  assert.ok(k > 0.8 && k <= 1, `phone scale ${k}`);
  assert.ok(w * k <= STORE_W - 2 * 120, 'phone leaves side space');
  for (const s of slides) {
    const bottom = layout(s).phoneTop + h * k;
    assert.ok(bottom <= STORE_H - BOTTOM_MARGIN + 0.5, `${s.raw}: phone ends at ${bottom.toFixed(0)}`);
    assert.ok(bottom <= STORE_H - 48, `${s.raw}: at least 48 px under the phone`);
  }
});

test('store 16:9: the whole phone fits, left of the caption', async () => {
  const { WIDE_STORE, wideTextHeight, phoneSize, widePhone } = await import('../src/store/slides.ts');
  const L = WIDE_STORE;
  const { w, h } = phoneSize(1080, 2400);
  const p = widePhone(1080, 2400);
  assert.ok(p.y >= 48 && p.y + h * p.k <= L.h - 48, `phone spans ${p.y}–${(p.y + h * p.k).toFixed(0)}`);
  assert.ok(p.x >= 48 && p.x + w * p.k + 80 <= L.text.x, 'gap between phone and caption');
  assert.ok(L.text.x + L.text.w <= L.w - 60, 'caption inside the right margin');
  for (const s of slides) assert.ok(wideTextHeight(s) < L.h - 160, `${s.raw}: caption block fits`);
});
