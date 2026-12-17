#!/usr/bin/env node
/* global __dirname, Buffer */
/**
 * Vocabulary sets are not in the app: the Words tab downloads them from the CDN (Cloudflare R2), so a new set
 * needs no app release. This script builds and uploads them:
 *
 *   npm run vocab:publish                 check every set (Jest), build dist/vocab/
 *   npm run vocab:publish -- --upload     the same, then upload: sets and pictures first, the index last
 *   npm run vocab:publish -- --terms      list every expression already taught, with its set (to check new notes)
 *
 * Sources: content/vocab/<id>.json, one set each, plus pictures in content/vocab/art/<id>/<name>.webp
 * (lossless with transparency, made with `npm run art:cutout`). A source has two fields the app never sees:
 * `order` (place in the list) and `added` (ISO date first published), plus an optional `"draft": true`, which keeps
 * the set out of the app: it is still checked but not published, so its section disappears from the Words tab
 * (phones drop it within 5 minutes of the upload). A picture is written as
 * { "file": "flag.webp", "label": "…" }; this script fills in its CDN path and shape.
 *
 * Sections (Words-tab headings: title, optional subtitle, icon, order) are in content/vocab/_sections.json;
 * every set names one with `"section": "<id>"`. Files starting with "_" are not sets.
 *
 * Output:
 *   vocab/index.v1.json             the list of sets (the only file that changes; cached 5 minutes)
 *   vocab/sets/<id>.<hash8>.json    one set; named by content hash, so it never changes once published
 *   vocab/art/<id>/<name>.<hash8>.webp
 *
 * Every expression is taught once. An item's `term` (source only, stripped on publish) names what it teaches;
 * without one it's the right word's `word`, the upgrade's `to`, or a dialogue line's `text` that has a `wrong`.
 * The build fails when a term (compared by `normalizeTerm`) is in two sets. Within one right-word set a word may
 * repeat (a wedge of lemon, a wedge of watermelon).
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
const SECTIONS_FILE = '_sections.json';
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const hash8 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);

/** Every source set, sorted by `order`. Fails on a file whose id doesn't match its name or lacks order/added. */
function readSources(dir = SRC_DIR) {
  const sources = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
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
      if (src.draft !== undefined && typeof src.draft !== 'boolean') throw new Error(`${f}: "draft" must be true or false`);
      if (typeof src.added !== 'string' || Number.isNaN(Date.parse(src.added))) throw new Error(`${f}: needs "added" (ISO date)`);
      return src;
    })
    .sort((a, b) => a.order - b.order || (a.id < b.id ? -1 : 1));
  const orders = sources.map((s) => s.order);
  const clash = orders.find((o, i) => orders.indexOf(o) !== i);
  if (clash !== undefined) throw new Error(`two sets have "order": ${clash}`);
  return sources;
}

/** The Words-tab sections, sorted by `order`. Fails on a missing file, a bad entry, or a repeated id or order. */
function readSections(dir = SRC_DIR) {
  const file = path.join(dir, SECTIONS_FILE);
  if (!fs.existsSync(file)) throw new Error(`missing content/vocab/${SECTIONS_FILE}`);
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!raw || !Array.isArray(raw.sections) || !raw.sections.length) throw new Error(`${SECTIONS_FILE}: needs a "sections" list`);
  const ids = new Set();
  const orders = new Set();
  for (const s of raw.sections) {
    const where = `${SECTIONS_FILE} → ${s && s.id}`;
    if (!s || typeof s.id !== 'string' || !ID.test(s.id)) throw new Error(`${SECTIONS_FILE}: every section needs a kebab-case "id"`);
    if (typeof s.title !== 'string' || !s.title.trim()) throw new Error(`${where}: needs a "title"`);
    if (typeof s.icon !== 'string' || !s.icon.trim()) throw new Error(`${where}: needs an "icon" (a MaterialCommunityIcons name)`);
    if (s.subtitle !== undefined && (typeof s.subtitle !== 'string' || !s.subtitle.trim())) throw new Error(`${where}: "subtitle" must be text`);
    if (typeof s.order !== 'number') throw new Error(`${where}: needs a numeric "order"`);
    if (ids.has(s.id)) throw new Error(`${SECTIONS_FILE}: two sections have the id "${s.id}"`);
    if (orders.has(s.order)) throw new Error(`${SECTIONS_FILE}: two sections have "order": ${s.order}`);
    ids.add(s.id);
    orders.add(s.order);
  }
  return [...raw.sections].sort((a, b) => a.order - b.order);
}

/** "A blessing in disguise!" → "blessing in disguise": case, quotes, punctuation, spacing and a leading article or "to" don't count. */
function normalizeTerm(term) {
  return String(term)
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[^\p{L}\p{N}' ]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(?:a|an|the|to) /, '');
}

/** What a source set teaches: [{ term, display }] per item (see the header comment for the defaults). */
function termsOf(source) {
  const out = [];
  for (const item of source.items ?? []) {
    if (!item) continue;
    if (item.term !== undefined) {
      if (typeof item.term !== 'string' || !item.term.trim()) throw new Error(`${source.id}: "term" must be text`);
      out.push(item.term);
    } else if (source.kind === 'right_word') out.push(item.word);
    else if (source.kind === 'upgrade') out.push(item.to);
    else if (source.kind === 'dialogue') for (const line of item.lines ?? []) if (line && line.wrong) out.push(line.text);
  }
  return out.filter((t) => typeof t === 'string').map((display) => ({ term: normalizeTerm(display), display }));
}

/** Expressions taught more than once: [{ term, display, sets: [id, …] }]. A repeat inside one right-word set is fine. */
function duplicateTerms(sources) {
  const seen = new Map();
  const dupes = [];
  for (const source of sources) {
    for (const { term, display } of termsOf(source)) {
      if (!term) continue;
      const first = seen.get(term);
      if (!first) seen.set(term, { display, sets: [source.id] });
      else if (first.sets.includes(source.id) && source.kind === 'right_word') continue;
      else {
        first.sets.push(source.id);
        if (!dupes.includes(first)) dupes.push(first);
      }
    }
  }
  return dupes.map((d) => ({ term: normalizeTerm(d.display), display: d.display, sets: d.sets }));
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
  delete set.draft;
  delete set.section; // only the index needs it
  const copies = [];
  const items = (set.items ?? []).map((source) => {
    if (!source || typeof source !== 'object') return source;
    const item = { ...source };
    delete item.term; // only the duplicate check needs it
    if (!item.art) return item;
    const { art, copy } = publishArt(set.id, item.art, dir);
    copies.push(copy);
    return { ...item, art };
  });
  return { set: { ...set, items }, copies };
}

/** Everything to upload: the index, each set file and each picture. */
function build(dir = SRC_DIR) {
  const sectionList = readSections(dir);
  const sectionIds = new Set(sectionList.map((s) => s.id));
  const sources = readSources(dir);
  const dupes = duplicateTerms(sources);
  if (dupes.length)
    throw new Error(
      `taught more than once (drop the repeat, or give it a different "term"):\n` +
        dupes.map((d) => `  "${d.display}" is in ${d.sets.join(' and ')}`).join('\n'),
    );
  const all = sources.map((source) => {
    if (!sectionIds.has(source.section))
      throw new Error(`${source.id}: "section" must be one of ${[...sectionIds].join(', ')} (content/vocab/${SECTIONS_FILE})`);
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
      section: source.section,
    };
    return { set, json, hash, entry, copies, remote: `vocab/sets/${set.id}.${hash}.json`, draft: source.draft === true };
  });
  // Drafts are built (so they're checked) but never published.
  const sets = all.filter((s) => !s.draft);
  const drafts = all.filter((s) => s.draft);
  // Only sections with a published set are listed; `order` stays in the source.
  const used = new Set(sets.map((s) => s.entry.section));
  const sections = sectionList
    .filter((s) => used.has(s.id))
    .map((s) => ({ id: s.id, title: s.title, ...(s.subtitle ? { subtitle: s.subtitle } : {}), icon: s.icon }));
  const index = { version: 1, sections, sets: sets.map((s) => s.entry) };
  return { sets, drafts, index };
}

function main(args) {
  if (args.includes('--terms')) {
    // Everything already taught, drafts included, for checking new notes before writing them.
    const rows = readSources().flatMap((s) => termsOf(s).map((t) => [t.display, s.id]));
    for (const [display, id] of rows.sort((a, b) => normalizeTerm(a[0]).localeCompare(normalizeTerm(b[0])))) console.log(`${display}\t${id}`);
    console.log(`(${rows.length} terms)`);
    return;
  }
  const upload = args.includes('--upload');
  // The app's own validators check every set first (src/vocab/__tests__/vocab-content.test.ts).
  execFileSync('npx', ['jest', 'src/vocab', '--silent'], { cwd: ROOT, stdio: 'inherit' });

  const { sets, drafts, index } = build();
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
  console.log(`${index.sections.length} sections, ${sets.length} sets, ${pictures} pictures → dist/vocab/`);
  for (const sec of index.sections) console.log(`  [${sec.title}] ${sets.filter((s) => s.entry.section === sec.id).map((s) => s.entry.id).join(', ')}`);
  for (const s of sets) console.log(`  ${s.entry.id.padEnd(20)} ${String(s.entry.count).padStart(3)} items  ${s.hash}`);
  for (const s of drafts) console.log(`  ${s.entry.id.padEnd(20)} draft: checked, not published`);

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

module.exports = { readSources, readSections, publishSet, build, normalizeTerm, termsOf, duplicateTerms, SRC_DIR };

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  }
}
