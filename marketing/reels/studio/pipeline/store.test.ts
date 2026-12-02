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

test('store 16:9: the phone stays left of the caption and its screen mostly in frame', async () => {
  const { WIDE_STORE, wideTextHeight, PHONE } = await import('../src/store/slides.ts');
  const L = WIDE_STORE;
  const phoneW = (PHONE.screenW + 2 * PHONE.bezel) * L.phone.k;
  const phoneH = ((PHONE.screenW * 2400) / 1080 + 2 * PHONE.bezel) * L.phone.k;
  assert.ok(L.phone.x + phoneW + 80 <= L.text.x, 'gap between phone and caption');
  assert.ok(L.text.x + L.text.w <= L.w - 60, 'caption inside the right margin');
  assert.ok(L.phone.y + phoneH - L.h < phoneH * 0.15, 'at most 15% of the phone below the frame');
  for (const s of slides) assert.ok(wideTextHeight(s) < L.h - 160, `${s.raw}: caption block fits`);
});
