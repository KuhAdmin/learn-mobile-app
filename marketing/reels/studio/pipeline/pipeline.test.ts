// Unit tests for the pure parts of the reel pipeline.   npm --prefix marketing/reels/studio test
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { chunkAt, chunkLine } from '../src/captions.ts';
import { ringLeft, secondsLeft } from '../src/clock.ts';
import { CUTAWAY_H, HEAD_CLEAR, HEAD_TOP, MAX_OFFSET, MOUTH_LIMIT, MOUTH_Y, ZONE_TOP, caption, fixCard, lines, setOffset, stack } from '../src/layout.ts';
import { cardFor, hasCaption } from '../src/stage.ts';
import { bannerOf, parseFixCard, words } from './build.ts';
import { notoName } from './emoji.ts';
import { allScriptIds, cells, loadScript, parseBeats, speakable, unquote } from './script.ts';
import { sfxFor } from './sfx.ts';
import { FPS, GAP_S, BEAT_GAP_S, END_CARD_S, SILENT_S, frameRms, layout, mouthLevels } from './timing.ts';
import { cacheKey, decodeWav, encodeWav, stripTags } from './tts.ts';

const require = createRequire(import.meta.url);
const { missingScenes } = require('../../../../scripts/reel-check.js');

test('table cells honour escaped pipes', () => {
  assert.deepEqual(cells('| 0–2 | Jay | "a \\| b" | x |'), ['0–2', 'Jay', '"a | b"', 'x']);
});

test('unquote strips only the outer quotes', () => {
  assert.equal(unquote(`"Myself needs an I, like 'I made it myself.'"`), `Myself needs an I, like 'I made it myself.'`);
  assert.equal(unquote('—'), '');
});

test('speakable drops stage directions', () => {
  assert.equal(speakable('Hello *waves* there [beat]'), 'Hello there');
});

test('blank time cells continue the previous beat', () => {
  const body = [
    '## Beats', '| Time | Who | Line | Animation | On-screen text | SFX |', '|---|---|---|---|---|---|',
    '| 0–2 | Jay | "Hi!" | waves | Hi? | record scratch |',
    '| | June | "Hello." | smiles | | |',
    '| 2–4 | June | "Fix." | leans | ✗ a → ✓ b · Card: rule | ding |',
    '| 36–38 | — | — | End card | Get the basics right. | sting tail |',
    '', '## End card',
  ].join('\n');
  const rows = parseBeats(body);
  assert.deepEqual(rows.map((r) => r.beat), [0, 0, 1, 2]);
  assert.deepEqual(rows.map((r) => r.who), ['Jay', 'June', 'June', null]);
  assert.equal(rows[3].endCard, true);
  assert.deepEqual(rows[0].sfx, ['record scratch']);
});

test('every script parses: one fix card, one end card (last), a line for every named speaker', () => {
  const ids = allScriptIds();
  assert.ok(ids.length >= 50);
  for (const id of ids) {
    const { rows } = loadScript(id);
    assert.equal(rows.filter((r) => parseFixCard(r.onScreen)).length, 1, `${id}: fix cards`);
    assert.equal(rows.filter((r) => r.endCard).length, 1, `${id}: end cards`);
    assert.ok(rows.at(-1)!.endCard, `${id}: end card is last`);
    for (const r of rows) if (r.who) assert.ok(speakable(r.line), `${id}: ${r.who} has no line: ${r.animation}`);
  }
});

test('a "—" row that is not the end card is a silent action', () => {
  const rows = parseBeats(['## Beats', '| a | b | c | d | e | f |', '|---|---|---|---|---|---|',
    '| 0–2 | — | — | Close-up: a fridge note | | |', '| 2–4 | — | — | End card | | |'].join('\n'));
  assert.deepEqual(rows.map((r) => [r.who, r.line, r.endCard]), [[null, '', false], [null, '', true]]);
});

test('fix card parts', () => {
  assert.deepEqual(parseFixCard('✗ Myself Jay → ✓ I\'m Jay · Card: Myself needs I earlier.'), { wrong: 'Myself Jay', right: "I'm Jay", rule: 'Myself needs I earlier.' });
  assert.deepEqual(parseFixCard('✗ a → ✓ b'), { wrong: 'a', right: 'b', rule: '' });
  assert.equal(parseFixCard('POV: your commute'), null);
  assert.equal(bannerOf('On screen: Do you say this?'), 'Do you say this?');
  assert.equal(bannerOf(''), undefined);
});

test('layout: gaps inside a beat, longer gaps between beats, fixed end card', () => {
  const { slots, total } = layout([
    { beat: 0, seconds: 1 },
    { beat: 0, seconds: 0 },
    { beat: 1, seconds: 2, hold: 0.5 },
    { beat: 2, seconds: 0, endCard: true },
  ]);
  const at = (s: number) => Math.round(s * FPS);
  assert.equal(slots[0].from, 0);
  assert.equal(slots[1].from, at(1 + GAP_S));
  assert.equal(slots[2].from, at(1 + GAP_S + SILENT_S + BEAT_GAP_S));
  assert.equal(slots[2].frames, at(1 + GAP_S + SILENT_S + BEAT_GAP_S + 2.5) - slots[2].from);
  assert.equal(slots[2].voiceFrames, at(2));
  assert.equal(total, at(1 + GAP_S + SILENT_S + BEAT_GAP_S + 2.5 + BEAT_GAP_S + END_CARD_S));
});

test('mouth levels follow loudness relative to the loudest frame', () => {
  const sr = 3000;
  const per = sr / FPS;
  const samples = new Float32Array(per * 4);
  const amps = [0, 0.2, 0.5, 1];
  amps.forEach((a, f) => { for (let i = 0; i < per; i++) samples[f * per + i] = i % 2 ? a : -a; });
  const rms = frameRms(samples, sr);
  assert.equal(rms.length, 4);
  assert.deepEqual(mouthLevels(rms), [0, 1, 2, 3]);
  assert.deepEqual(mouthLevels([0, 0]), [0, 0]);
});

test('wav round trip', () => {
  const s = new Float32Array([0, 0.5, -0.5, 0.25]);
  const back = decodeWav(encodeWav(s, 24000));
  assert.equal(back.sampleRate, 24000);
  back.samples.forEach((v, i) => assert.ok(Math.abs(v - s[i]) < 1e-3));
});

test('tts cache key is stable and changes with any part', () => {
  const k = cacheKey('elevenlabs', 'eleven_v3', 'voiceA', 0.5, 'Hi');
  assert.equal(k, cacheKey('elevenlabs', 'eleven_v3', 'voiceA', 0.5, 'Hi'));
  assert.notEqual(k, cacheKey('elevenlabs', 'eleven_v3', 'voiceA', 0.5, '[excited] Hi'));
  assert.notEqual(k, cacheKey('elevenlabs', 'eleven_v3', 'voiceB', 0.5, 'Hi'));
  assert.notEqual(k, cacheKey('elevenlabs', 'eleven_v3', 'voiceA', 1, 'Hi'));
});

test('a tagged "say" line must speak the caption words', () => {
  assert.equal(stripTags('[excited] Hi everyone, [laughs] myself Jay!'), 'Hi everyone, myself Jay!');
  assert.equal(words(stripTags("[warmly] Like 'I made it myself.' Just say: I'm Jay.")), words("Like 'I made it myself.' Just say: I’m Jay."));
  assert.equal(words('…Should there be?'), 'should there be');
  assert.notEqual(words('Hi everyone, I am Jay'), words('Hi everyone, myself Jay!'));
});

test('wav decoder skips extra chunks before the data', () => {
  const plain = encodeWav(new Float32Array([0.5, -0.5]), 44100);
  const list = Buffer.alloc(8 + 4);
  list.write('LIST', 0);
  list.writeUInt32LE(4, 4);
  list.write('INFO', 8);
  const withList = Buffer.concat([plain.subarray(0, 36), list, plain.subarray(36)]);
  const back = decodeWav(withList);
  assert.equal(back.sampleRate, 44100);
  assert.equal(back.samples.length, 2);
});

test('captions split into short phrases that cover the whole line in order', () => {
  const line = "Myself needs an I earlier in the same sentence, like 'I made it myself.' To introduce yourself, just say: I'm Jay.";
  const chunks = chunkLine(line);
  assert.equal(chunks.flatMap((c) => c.words).join(' '), line);
  for (const c of chunks) assert.ok(c.words.join(' ').length <= 34 || c.words.length === 1);
  assert.equal(chunks[0].start, 0);
  assert.ok(Math.abs(chunks.at(-1)!.end - 1) < 1e-9);
  assert.equal(chunkAt(chunks, 0), 0);
  assert.equal(chunkAt(chunks, 1), chunks.length - 1);
});

test('sound effect labels map to the synthesised set', () => {
  assert.equal(sfxFor('record scratch'), 'scratch');
  assert.equal(sfxFor('sting tail'), 'sting-tail');
  assert.equal(sfxFor('sting'), 'sting');
  assert.equal(sfxFor('comic boing'), 'boing');
  assert.equal(sfxFor('lift ding'), 'ding');
  assert.equal(sfxFor('sad trombone'), 'trombone');
  assert.equal(sfxFor('moo'), null);
});

test('noto emoji file names drop variation selectors', () => {
  assert.equal(notoName('🐮'), 'emoji_u1f42e.svg');
  assert.equal(notoName('☕️'), 'emoji_u2615.svg');
  assert.equal(notoName('🙋‍♂️'), 'emoji_u1f64b_200d_2642.svg');
});

test('reels:check wants a scene file once a reel is approved', () => {
  const scripts = [
    { file: 'R001-a.md', meta: { id: 'R001', status: 'draft' } },
    { file: 'R002-b.md', meta: { id: 'R002', status: 'approved' } },
    { file: 'R003-c.md', meta: { id: 'R003', status: 'posted' } },
  ];
  const problems = missingScenes(scripts, (id: string) => id === 'R003');
  assert.equal(problems.length, 1);
  assert.match(problems[0], /R002-b\.md.*scenes\/R002\.json/);
});

test('countdown shows whole seconds left and reaches 0 at the end card', () => {
  const end = 30 * 40; // end card at 40 s
  assert.equal(secondsLeft(0, end, 30), 40);
  assert.equal(secondsLeft(1, end, 30), 40);
  assert.equal(secondsLeft(30, end, 30), 39);
  assert.equal(secondsLeft(end - 1, end, 30), 1);
  assert.equal(secondsLeft(end, end, 30), 0);
  assert.equal(secondsLeft(end + 50, end, 30), 0);
  assert.equal(ringLeft(0, end), 1);
  assert.equal(ringLeft(end / 2, end), 0.5);
  assert.equal(ringLeft(end + 5, end), 0);
});

test('text wraps by words at a given width', () => {
  assert.equal(lines('short', 84, 800), 1);
  assert.ok(lines('Have takes -ing only when it means an activity. You are having lunch.', 42, 600) >= 2);
});

test('caption only: the set stays at its base; the caption sits at the top of the zone', () => {
  const s = stack(null, true);
  assert.equal(s.captionTop, ZONE_TOP);
  assert.equal(setOffset(s.bottom), Math.max(0, s.bottom + HEAD_CLEAR - HEAD_TOP));
  assert.equal(setOffset(stack(null, false).bottom), 0);
});

test('a card pushes the caption under it and the set down to clear both', () => {
  const s = stack({ kind: 'cutaway' }, true);
  assert.equal(s.captionTop, ZONE_TOP + CUTAWAY_H + 24);
  assert.equal(s.bottom, s.captionTop + caption.height());
  const off = setOffset(s.bottom);
  assert.ok(off > 0);
  assert.ok(HEAD_TOP + off >= s.bottom + HEAD_CLEAR - 0.001, 'heads clear the text');
});

test('the set never pushes the mouths into the bottom overlay area, and never moves up', () => {
  assert.equal(setOffset(5000), MAX_OFFSET);
  assert.ok(MOUTH_Y + MAX_OFFSET <= MOUTH_LIMIT);
  assert.equal(setOffset(-100), 0);
});

test('fix card height grows with a long rule', () => {
  const short = fixCard.height({ wrong: 'a', right: 'b', rule: 'Short rule.' });
  const long = fixCard.height({ wrong: 'a', right: 'b', rule: 'Have takes -ing only when it means an activity, and here is a lot more text to wrap.' });
  assert.ok(long > short);
});

test('card slot: cutaway first, then the fix card for its row and the next, then a banner', () => {
  const row = (o: Record<string, unknown>) => ({ who: 'Jay', line: 'x', from: 0, frames: 1, voiceFrames: 1, mouth: [], june: 'talk', jay: 'talk', endCard: false, ...o }) as any;
  const fix = { wrong: 'w', right: 'r', rule: 'rule' };
  const rows = [row({ banner: 'Hook?' }), row({ cutaway: { items: [] } }), row({ fix }), row({ banner: 'ignored under fix' }), row({}), row({ who: null, line: '', endCard: true })];
  assert.deepEqual(rows.map((_, i) => cardFor(rows, i)?.kind ?? null), ['banner', 'cutaway', 'fix', 'fix', null, null]);
  assert.deepEqual(rows.map(hasCaption), [true, true, true, true, true, false]);
});

test('tts: reels use the free key, Play Store content the paid key, and their clips never mix', async () => {
  const { USE_KEY, elevenCacheParts } = await import('./tts.ts');
  assert.equal(USE_KEY.reels, 'ELEVENLABS_API_KEY');
  assert.equal(USE_KEY.playstore, 'ELEVENLABS_API_KEY_PLAYSTORE');
  // Reels keep their existing cache identity, so already-paid-for reel clips stay cached.
  assert.equal(cacheKey(...elevenCacheParts('reels', 'eleven_v3', 'v', 0.5, 'Hi')), cacheKey('elevenlabs', 'eleven_v3', 'v', 0.5, 'Hi'));
  assert.notEqual(cacheKey(...elevenCacheParts('playstore', 'eleven_v3', 'v', 0.5, 'Hi')), cacheKey(...elevenCacheParts('reels', 'eleven_v3', 'v', 0.5, 'Hi')));
});

test('covers: episode from the id; every script has a distinct title; the cover clears the heads', async () => {
  const { episodeOf, cover } = await import('../src/coverLayout.ts');
  assert.equal(episodeOf('R001'), 1);
  assert.equal(episodeOf('R050'), 50);
  assert.throws(() => episodeOf('X1'));
  const titles = allScriptIds().map((id) => loadScript(id).meta.title?.trim() ?? '');
  for (const [k, t] of titles.entries()) assert.ok(t, `${allScriptIds()[k]}: no title`);
  assert.equal(new Set(titles.map((t) => t.toLowerCase())).size, titles.length, 'titles repeat, so covers would too');
  for (const t of titles) {
    // Inside Instagram's 3:4 grid crop, and the set can slide far enough to clear it.
    assert.ok(ZONE_TOP >= 240 && cover.bottom(t) <= 1680, t);
    assert.ok(cover.bottom(t) + HEAD_CLEAR - HEAD_TOP <= MAX_OFFSET, `${t}: cover too tall for the set to clear`);
  }
});
