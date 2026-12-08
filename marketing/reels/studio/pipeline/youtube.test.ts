// The Slip Happens adapter for youtube-uploader (marketing/reels/yt-upload.config.mjs): script → YouTube manifest.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
// @ts-ignore: plain JS config, no types
import config, { captionLines, frontmatter, playLink, reelManifest, setFrontmatter } from '../../yt-upload.config.mjs';
// @ts-ignore: plain JS package, no types
import { checkManifest } from 'youtube-uploader';

for (const id of ['R001', 'R002', 'R003', 'R004']) {
  test(`youtube: ${id} maps to a valid Short manifest`, () => {
    const m = { ...config.defaults, ...reelManifest(id, { dryRun: true }), id };
    const { errors } = checkManifest(m, { probe: { width: 1080, height: 1920, seconds: 44, codec: 'h264' }, thumbBytes: 500_000 });
    assert.deepEqual(errors, []);
    assert.match(m.title, / #Shorts$/);
    assert.equal(m.file, `out/${id}.mp4`);
    assert.equal(m.thumbnail, `out/covers/${id}.png`);
    // The caption's teaching lines and hashtags are in; "Link in bio" (Instagram-only) is not.
    assert.match(m.description, /#SlipHappens/);
    assert.doesNotMatch(m.description, /link in bio/i);
    assert.ok(m.description.split('\n').length > 12, 'caption body, Play link, follow links, credit, hashtags');
    assert.ok(m.description.includes(playLink(`slip_${id}`)));
    assert.match(m.description, /Voices: ElevenLabs/, 'free-plan voices must be credited');
    assert.doesNotMatch(m.description, /youtube\.com\/@/, 'no link to the channel the viewer is on');
    assert.ok(m.tags.includes('SlipHappens') && m.tags.includes('Kuhedu'));
  });
}

test('youtube: a draft reel is refused for a real upload, noted in a dry run', () => {
  const dir = path.join(import.meta.dirname, '..', '..', 'scripts');
  const draft = readdirSync(dir)
    .filter((f) => /^R\d{3}-.*\.md$/.test(f))
    .find((f) => frontmatter(readFileSync(path.join(dir, f), 'utf8')).status === 'draft');
  if (!draft) return; // every reel is approved or posted
  const id = draft.slice(0, 4);
  assert.throws(() => reelManifest(id), /still a draft/);
  assert.match(reelManifest(id, { dryRun: true }).notes.join(), /still a draft/);
});

test('youtube: Play link carries the UTM campaign as an install referrer', () => {
  const u = new URL(playLink('slip_R004'));
  assert.equal(u.searchParams.get('id'), 'com.kuhedu.learnenglishbitbybit');
  assert.equal(u.searchParams.get('referrer'), 'utm_source=youtube&utm_medium=shorts&utm_campaign=slip_R004');
});

test('youtube: write-back edits only the frontmatter', () => {
  const s = '---\nid: R009\nstatus: approved\nposted_on: ""\nutm_campaign: slip_R009\n---\n\n## Caption\nHi\nstatus: not frontmatter\n';
  const a = setFrontmatter(s, 'youtube_url', 'https://youtube.com/shorts/x');
  assert.match(a, /posted_on: ""\nyoutube_url: "https:\/\/youtube.com\/shorts\/x"\nutm_campaign/);
  const b = setFrontmatter(a, 'youtube_url', 'https://youtube.com/shorts/y');
  assert.equal((b.match(/youtube_url/g) ?? []).length, 1);
  const c = setFrontmatter(b, 'posted_on', '2026-12-10');
  assert.match(c, /^posted_on: "2026-12-10"$/m);
  assert.match(c, /status: not frontmatter/, 'body untouched');
  assert.deepEqual(captionLines(s), ['Hi', 'status: not frontmatter']);
});
