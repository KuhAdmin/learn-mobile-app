#!/usr/bin/env node
/* global __dirname, Buffer */
/**
 * "Use it" units (read → listen → speak → write after a grammar lesson) are not in the app: they're downloaded
 * from the CDN (Cloudflare R2), so a new unit needs no app release. This script voices, builds and uploads them:
 *
 *   npm run skills:publish                        check every unit (Jest), build dist/skills/
 *   npm run skills:publish -- --audio --dry-run   list the lines that still need a recording, and their characters
 *   npm run skills:publish -- --audio             get those recordings: from R2 if already there, else ElevenLabs
 *   npm run skills:publish -- --upload            build, then upload: units and audio first, the index last
 *
 * Sources: content/skills/<topic id>.json (the lesson's path id, e.g. s1.1.02.json), one unit each. A source has
 * fields the app never sees: `cast` (speaker name → "female" | "male"), `added` (ISO date) and an optional
 * `"draft": true` (checked, not published). Recordings are filled in here: every listening line and every
 * speaking model answer gets `audio` once its recording exists in content/skills/audio/ (not committed; R2 keeps
 * the published copies). Speaking prompts and the writing task carry `requirements` (a compromise pattern or a
 * word list each), which the app marks on the device; they pass through unchanged.
 *
 * Voices: content/skills/_voices.json (the brand voices June and Jay). Audio is made only with the paid
 * ElevenLabs key, ELEVENLABS_API_KEY_PLAYSTORE, from the environment or marketing/reels/studio/.env.local.
 * A recording is named by a hash of model + voice + settings + text, so an unchanged line is never paid for twice.
 *
 * Output:
 *   skills/index.v1.json             which lessons have a unit (the only file that changes; cached 5 minutes)
 *   skills/units/<id>.<hash8>.json   one unit; named by content hash, so it never changes once published
 *   skills/audio/<hash16>.mp3
 *
 * Upload needs rclone with a remote named "r2" (README → "Lesson pictures on the CDN").
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'content', 'skills');
const AUDIO_DIR = path.join(SRC_DIR, 'audio');
const OUT_DIR = path.join(ROOT, 'dist', 'skills');
const REGISTRY = path.join(ROOT, 'src', 'lessons', 'registry.ts');
const STUDIO_ENV = path.join(ROOT, 'marketing', 'reels', 'studio', '.env.local');
const BUCKET = 'r2:kuhedu-learn-media';
const INDEX_FILE = 'index.v1.json';
const IMMUTABLE = 'Cache-Control: public, max-age=31536000, immutable';
const SHORT = 'Cache-Control: public, max-age=300';
const KEY_NAME = 'ELEVENLABS_API_KEY_PLAYSTORE';

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const hash8 = (buf) => sha(buf).slice(0, 8);

/** Path topic id → lesson content file, from the lesson registry (`'s1.1.02': () => require('./content/1-1-2.json')`). */
function lessonFiles(registry = REGISTRY) {
  const out = new Map();
  const re = /'([^']+)':\s*\(\)\s*=>\s*require\('\.\/content\/([^']+\.json)'\)/g;
  for (const m of fs.readFileSync(registry, 'utf8').matchAll(re)) out.set(m[1], path.join(path.dirname(registry), 'content', m[2]));
  return out;
}

const normSentence = (s) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d"]/g, '').replace(/\s+/g, ' ').trim();

/** Every sentence of 5+ words in a lesson file (pages, examples, questions), normalised, for the no-copying check. */
function lessonSentences(file) {
  const out = new Set();
  const walk = (v) => {
    if (typeof v === 'string') {
      for (const s of v.split(/(?<=[.!?])\s+/)) if (s.split(' ').length >= 5) out.add(normSentence(s));
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(JSON.parse(fs.readFileSync(file, 'utf8')));
  return out;
}

function readVoices(dir = SRC_DIR) {
  const v = JSON.parse(fs.readFileSync(path.join(dir, '_voices.json'), 'utf8'));
  if (typeof v.model !== 'string' || !v.voices || typeof v.voices.female !== 'string' || typeof v.voices.male !== 'string')
    throw new Error('_voices.json needs "model" and "voices": { "female", "male" }');
  return { model: v.model, stability: typeof v.stability === 'number' ? v.stability : 0.5, voices: v.voices, narrator: v.narrator ?? 'female' };
}

/** Every source unit, sorted by id. Fails on a file whose id doesn't match its name, or a unit for a lesson that doesn't exist. */
function readSources(dir = SRC_DIR, lessons = lessonFiles()) {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => {
      let src;
      try {
        src = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      } catch (e) {
        throw new Error(`${f}: not valid JSON (${e.message})`);
      }
      const id = f.replace(/\.json$/, '');
      if (src.id !== id) throw new Error(`${f}: "id" must be "${id}"`);
      if (!lessons.has(id)) throw new Error(`${f}: no lesson has the path id "${id}" (src/lessons/registry.ts)`);
      if (typeof src.added !== 'string' || Number.isNaN(Date.parse(src.added))) throw new Error(`${f}: needs "added" (ISO date)`);
      if (src.draft !== undefined && typeof src.draft !== 'boolean') throw new Error(`${f}: "draft" must be true or false`);
      return src;
    })
    .sort((a, b) => (a.id < b.id ? -1 : 1));
}

/** Every line a unit speaks: [{ where, text, voiceId }] (listening lines by speaker, model answers by the narrator). */
function spokenLines(source, voices) {
  const cast = source.cast ?? {};
  const voiceOf = (speaker) => {
    const kind = cast[speaker];
    if (kind !== 'female' && kind !== 'male') throw new Error(`${source.id}: add "${speaker}" to "cast" as "female" or "male"`);
    return voices.voices[kind];
  };
  const out = [];
  (source.listen?.lines ?? []).forEach((l, i) => out.push({ where: ['listen', 'lines', i], text: String(l.text).trim(), voiceId: voiceOf(l.speaker) }));
  (source.speak?.prompts ?? []).forEach((p, i) => out.push({ where: ['speak', 'prompts', i], text: String(p.model).trim(), voiceId: voices.voices[voices.narrator] }));
  return out;
}

/** The recording's file name: a hash of everything that changes the sound. */
const audioName = (line, voices) => `${sha(JSON.stringify([voices.model, line.voiceId, voices.stability, line.text])).slice(0, 16)}.mp3`;

/** A source unit → what the app downloads: source-only fields dropped, `audio` filled in where the recording exists. */
function publishUnit(source, voices, audioDir = AUDIO_DIR) {
  const unit = JSON.parse(JSON.stringify(source));
  delete unit.cast;
  delete unit.added;
  delete unit.draft;
  const files = [];
  let missing = 0;
  for (const line of spokenLines(source, voices)) {
    const name = audioName(line, voices);
    const target = line.where.reduce((o, k) => o[k], unit);
    delete target.audio;
    if (fs.existsSync(path.join(audioDir, name))) {
      target.audio = `skills/audio/${name}`;
      files.push(name);
    } else missing++;
  }
  return { unit, files, missing };
}

function build(dir = SRC_DIR) {
  const voices = readVoices(dir);
  const all = readSources(dir).map((source) => {
    const { unit, files, missing } = publishUnit(source, voices, path.join(dir, 'audio'));
    const json = JSON.stringify(unit);
    const hash = hash8(Buffer.from(json));
    return { unit, json, hash, files, missing, draft: source.draft === true, remote: `skills/units/${unit.id}.${hash}.json`, entry: { id: unit.id, title: unit.title, hash } };
  });
  const units = all.filter((u) => !u.draft);
  return { units, drafts: all.filter((u) => u.draft), index: { version: 1, units: units.map((u) => u.entry) }, voices };
}

/** The paid key, from the environment or the studio's .env.local. Never printed. */
function paidKey() {
  if (!process.env[KEY_NAME] && fs.existsSync(STUDIO_ENV)) process.loadEnvFile(STUDIO_ENV);
  const key = process.env[KEY_NAME]?.trim();
  if (!key) throw new Error(`${KEY_NAME} is not set (marketing/reels/studio/.env.local). App audio is made only with the paid key.`);
  return key;
}

async function makeAudio(dryRun) {
  const voices = readVoices();
  const needed = new Map();
  for (const source of readSources())
    for (const line of spokenLines(source, voices)) {
      const name = audioName(line, voices);
      if (!fs.existsSync(path.join(AUDIO_DIR, name))) needed.set(name, { ...line, unit: source.id });
    }
  if (!needed.size) return console.log('every line has its recording');

  // Already on R2 (made on another machine)? Download instead of paying again.
  let remote = new Set();
  try {
    remote = new Set(execFileSync('rclone', ['lsf', `${BUCKET}/skills/audio`], { encoding: 'utf8' }).split('\n').filter(Boolean));
  } catch {
    console.log('(could not list R2; assuming nothing is there yet)');
  }
  const download = [...needed.keys()].filter((n) => remote.has(n));
  const generate = [...needed.entries()].filter(([n]) => !remote.has(n));
  const chars = generate.reduce((n, [, l]) => n + l.text.length, 0);
  console.log(`${needed.size} lines need a recording: ${download.length} on R2 already, ${generate.length} to make (${chars} characters, billed by ElevenLabs)`);
  for (const [n, l] of generate) console.log(`  ${l.unit}  ${n}  ${l.text.slice(0, 70)}`);
  if (dryRun) return;

  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  for (const n of download) execFileSync('rclone', ['copyto', `${BUCKET}/skills/audio/${n}`, path.join(AUDIO_DIR, n)], { stdio: 'inherit' });
  if (!generate.length) return;
  const key = paidKey();
  for (const [n, l] of generate) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${l.voiceId}?output_format=mp3_44100_64`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({ text: l.text, model_id: voices.model, voice_settings: { stability: voices.stability } }),
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`ElevenLabs ${res.status} on ${l.unit} "${l.text.slice(0, 40)}": ${body.slice(0, 200)}`);
    }
    fs.writeFileSync(path.join(AUDIO_DIR, n), Buffer.from(await res.arrayBuffer()));
    console.log(`  made ${n}`);
  }
}

function publish(upload) {
  // The app's own validators check every unit first (src/skills/__tests__/skills-content.test.ts).
  execFileSync('npx', ['jest', 'src/skills', '--silent'], { cwd: ROOT, stdio: 'inherit' });
  const { units, drafts, index } = build();
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  for (const u of units) {
    const out = path.join(ROOT, 'dist', u.remote);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, u.json);
    for (const f of u.files) {
      const to = path.join(OUT_DIR, 'audio', f);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(path.join(AUDIO_DIR, f), to);
    }
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, INDEX_FILE), JSON.stringify(index, null, 2) + '\n');
  console.log(`${units.length} units → dist/skills/`);
  for (const u of units) console.log(`  ${u.entry.id.padEnd(12)} ${u.hash}  ${u.files.length} recordings${u.missing ? `, ${u.missing} without (run --audio)` : ''}`);
  for (const u of drafts) console.log(`  ${u.entry.id.padEnd(12)} draft: checked, not published`);

  if (!upload) return;
  const missing = units.reduce((n, u) => n + u.missing, 0);
  if (missing) throw new Error(`${missing} lines have no recording yet: run npm run skills:publish -- --audio first`);
  try {
    execFileSync('rclone', ['version'], { stdio: 'ignore' });
  } catch {
    throw new Error('rclone is not installed: brew install rclone, then rclone config (README → "Lesson pictures on the CDN")');
  }
  // 1. Units and audio: add-only and immutable, so phones never see a half-published unit.
  execFileSync('rclone', ['copy', OUT_DIR, `${BUCKET}/skills`, '--exclude', INDEX_FILE, '--ignore-existing', '--transfers', '8', '--header-upload', IMMUTABLE], { stdio: 'inherit' });
  // 2. Then the index, always replaced; phones pick it up within 5 minutes.
  execFileSync('rclone', ['copyto', path.join(OUT_DIR, INDEX_FILE), `${BUCKET}/skills/${INDEX_FILE}`, '--ignore-times', '--header-upload', SHORT], { stdio: 'inherit' });
  console.log(`uploaded to ${BUCKET}/skills (index last)`);
}

module.exports = { readSources, readVoices, lessonFiles, lessonSentences, normSentence, spokenLines, audioName, publishUnit, build, SRC_DIR };

if (require.main === module) {
  const args = process.argv.slice(2);
  const run = args.includes('--audio') ? makeAudio(args.includes('--dry-run')) : Promise.resolve().then(() => publish(args.includes('--upload')));
  run.catch((err) => {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  });
}
