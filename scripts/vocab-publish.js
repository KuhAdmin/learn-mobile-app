#!/usr/bin/env node
/* global __dirname, Buffer */
/**
 * Vocabulary sets are not in the app: the Words tab downloads them from the CDN (Cloudflare R2), so a new set
 * needs no app release. This script builds and uploads them:
 *
 *   npm run vocab:publish                 check every set (Jest), build dist/vocab/
 *   npm run vocab:publish -- --upload     the same, then upload: sets and pictures first, the index last
 *
 * Sources: content/vocab/<id>.json, one set each, plus pictures in content/vocab/art/<id>/<name>.webp
 * (lossless with transparency, made with `npm run art:cutout`). A source has two fields the app never sees:
 * `order` (place in the list) and `added` (ISO date first published). A picture is written as
 * { "file": "flag.webp", "label": "…" }; this script fills in its CDN path and shape.
 *
 * Output:
 *   vocab/index.v1.json             the list of sets (the only file that changes; cached 5 minutes)
 *   vocab/sets/<id>.<hash8>.json    one set; named by content hash, so it never changes once published
 *   vocab/art/<id>/<name>.<hash8>.webp
 *
 * Upload needs rclone with a remote named "r2" (README → "Lesson pictures on the CDN").
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { webpHasAlpha, webpSize } = require('./art-cutout');

const ROOT = path.join(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'content', 'vocab');
const OUT_DIR = path.join(ROOT, 'dist', 'vocab');
const BUCKET = 'r2:kuhedu-learn-media';
const INDEX_FILE = 'index.v1.json';
const IMMUTABLE = 'Cache-Control: public, max-age=31536000, immutable';
const SHORT = 'Cache-Control: public, max-age=300';

const hash8 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);

/** Every source set, sorted by `order`. Fails on a file whose id doesn't match its name or lacks order/added. */
function readSources(dir = SRC_DIR) {
  const sources = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const file = path.join(dir, f);
      let src;
      try {
        src = JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch (e) {
        throw new Error(`${f}: not valid JSON (${e.message})`);
      }
      if (src.id !== f.replace(/\.json$/, '')) throw new Error(`${f}: "id" must be "${f.replace(/\.json$/, '')}"`);
      if (typeof src.order !== 'number') throw new Error(`${f}: needs a numeric "order"`);
      if (typeof src.added !== 'string' || Number.isNaN(Date.parse(src.added))) throw new Error(`${f}: needs "added" (ISO date)`);
      return src;
    })
    .sort((a, b) => a.order - b.order || (a.id < b.id ? -1 : 1));
  const orders = sources.map((s) => s.order);
  const clash = orders.find((o, i) => orders.indexOf(o) !== i);
  if (clash !== undefined) throw new Error(`two sets have "order": ${clash}`);
  return sources;
}

/** A source picture → its published form, plus the file to copy. */
function publishArt(setId, art, dir) {
  if (!art || typeof art.file !== 'string' || typeof art.label !== 'string')
    throw new Error(`${setId}: a picture needs "file" and "label"`);
  const file = path.join(dir, 'art', setId, art.file);
  if (!fs.existsSync(file)) throw new Error(`${setId}: missing picture content/vocab/art/${setId}/${art.file}`);
  const buf = fs.readFileSync(file);
  if (!webpHasAlpha(buf)) throw new Error(`${setId}/${art.file}: needs a transparent background (npm run art:cutout)`);
  const size = webpSize(buf);
  if (!size) throw new Error(`${setId}/${art.file}: not a WebP the app can size`);
  const src = `vocab/art/${setId}/${art.file.replace(/\.webp$/i, `.${hash8(buf)}.webp`)}`;
  return { art: { src, aspect: Math.round((size.width / size.height) * 1000) / 1000, label: art.label }, copy: { from: file, to: src } };
}

/** A source set → what the app downloads (no order/added; pictures resolved). */
function publishSet(source, dir = SRC_DIR) {
  const set = { ...source };
  delete set.order;
  delete set.added;
  const copies = [];
  const items = (set.items ?? []).map((item) => {
    if (!item || !item.art) return item;
    const { art, copy } = publishArt(set.id, item.art, dir);
    copies.push(copy);
    return { ...item, art };
  });
  return { set: { ...set, items }, copies };
}

/** Everything to upload: the index, each set file and each picture. */
function build(dir = SRC_DIR) {
  const sets = readSources(dir).map((source) => {
    const { set, copies } = publishSet(source, dir);
    const json = JSON.stringify(set);
    const hash = hash8(Buffer.from(json));
    const entry = {
      id: set.id,
      title: set.title,
      ...(set.subtitle ? { subtitle: set.subtitle } : {}),
      kind: set.kind,
      ...(set.icon ? { icon: set.icon } : {}),
      count: set.items.length,
      hash,
      added: source.added,
    };
    return { set, json, hash, entry, copies, remote: `vocab/sets/${set.id}.${hash}.json` };
  });
  const index = { version: 1, sets: sets.map((s) => s.entry) };
  return { sets, index };
}

function main(args) {
  const upload = args.includes('--upload');
  // The app's own validators check every set first (src/vocab/__tests__/vocab-content.test.ts).
  execFileSync('npx', ['jest', 'src/vocab', '--silent'], { cwd: ROOT, stdio: 'inherit' });

  const { sets, index } = build();
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  for (const s of sets) {
    const out = path.join(ROOT, 'dist', s.remote);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, s.json);
    for (const c of s.copies) {
      const to = path.join(ROOT, 'dist', c.to);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(c.from, to);
    }
  }
  fs.writeFileSync(path.join(OUT_DIR, INDEX_FILE), JSON.stringify(index, null, 2) + '\n');
  const pictures = sets.reduce((n, s) => n + s.copies.length, 0);
  console.log(`${sets.length} sets, ${pictures} pictures → dist/vocab/`);
  for (const s of sets) console.log(`  ${s.entry.id.padEnd(20)} ${String(s.entry.count).padStart(3)} items  ${s.hash}`);

  if (upload) {
    try {
      execFileSync('rclone', ['version'], { stdio: 'ignore' });
    } catch {
      throw new Error('rclone is not installed: brew install rclone, then rclone config (README → "Lesson pictures on the CDN")');
    }
    // 1. Sets and pictures: add-only and immutable, so phones never see a half-published set.
    execFileSync(
      'rclone',
      ['copy', OUT_DIR, `${BUCKET}/vocab`, '--exclude', INDEX_FILE, '--ignore-existing', '--transfers', '8', '--header-upload', IMMUTABLE],
      { stdio: 'inherit' },
    );
    // 2. Then the index, always replaced; phones pick it up within 5 minutes.
    execFileSync(
      'rclone',
      ['copyto', path.join(OUT_DIR, INDEX_FILE), `${BUCKET}/vocab/${INDEX_FILE}`, '--ignore-times', '--header-upload', SHORT],
      { stdio: 'inherit' },
    );
    console.log(`uploaded to ${BUCKET}/vocab (index last)`);
  }
}

module.exports = { readSources, publishSet, build, SRC_DIR };

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  }
}
