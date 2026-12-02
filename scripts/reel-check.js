#!/usr/bin/env node
/**
 * Reel script check for the "Slip Happens" series (marketing/reels/scripts/*.md).
 *
 *   npm run reels:check                         → checks every script; exits 1 on any problem
 *   npm run reels:check -- --write-registry     → also rewrites the generated part of marketing/reels/registry.md
 *   npm run reels:check -- --unused             → lists shipped lessons that no script uses yet
 *
 * Each script starts with a frontmatter block (--- key: value ---). The frontmatter is the single source of truth:
 * registry.md is generated from it. A script is rejected when:
 *   - a required field is missing, or a value is outside its allowed list (status, context, comic_device, hook_type)
 *   - its lesson isn't registered in src/lessons/registry.ts (the app must ship it), or lesson_title doesn't match
 *   - its wrong sentence repeats (or contains) another script's, ignoring case and punctuation
 *   - its lesson is used by another script fewer than LESSON_GAP reels apart, or ever with the same context
 *   - a context or comic device appears more than MAX_IN_WINDOW times in any WINDOW consecutive reels
 *   - utm_campaign isn't slip_<id>, a body section is missing, or the beats don't end between 30 and 40 seconds
 *   - its status is approved or posted but it has no scene file (marketing/reels/scenes/<id>.json) for the studio
 * Plain Node, no build step; the pure functions are exported for tests.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SCRIPTS_DIR = path.join(ROOT, 'marketing/reels/scripts');
const SCENES_DIR = path.join(ROOT, 'marketing/reels/scenes');
const REGISTRY_MD = path.join(ROOT, 'marketing/reels/registry.md');
const LESSON_REGISTRY = path.join(ROOT, 'src/lessons/registry.ts');
const CONTENT_DIR = path.join(ROOT, 'src/lessons/content');
const MARKER = '<!-- Generated below by `npm run reels:check -- --write-registry`. Do not edit by hand. -->';

const REQUIRED = ['id', 'title', 'lesson', 'lesson_title', 'slip_wrong', 'slip_right', 'rule_line', 'context', 'comic_device', 'hook_type', 'status', 'posted_on', 'utm_campaign'];
const STATUS = ['draft', 'approved', 'posted'];
// Extend these lists in the series bible (marketing/reels/README.md) and here together.
const CONTEXTS = ['meeting-people', 'home-family', 'work-office', 'friends-social', 'love-dating', 'study-exams', 'travel-commute', 'messages-online', 'events-celebrations', 'shopping-money', 'health-fitness', 'entertainment'];
const DEVICES = ['literal-take', 'meaning-flip', 'escalation', 'over-correction', 'mimic-back', 'sound-twist', 'role-play', 'parody', 'group-chat', 'callback'];
const HOOKS = ['slip-cold-open', 'reaction-freeze', 'pov', 'viewer-question', 'overheard'];
const SECTIONS = ['## Hook variants', '## Beats', '## End card', '## Caption', '## Story', '## Metrics'];
const LESSON_GAP = 10;
const WINDOW = 5;
const MAX_IN_WINDOW = 2;

/** Parses the leading --- frontmatter block into { meta, body }. Values may be wrapped in double quotes. */
function parseScript(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    let v = line.slice(i + 1).trim();
    if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1).replace(/\\"/g, '"');
    meta[line.slice(0, i).trim()] = v;
  }
  return { meta, body: m[2] };
}

/** Lowercase, no punctuation, single spaces: used to compare slips. */
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const idNum = (id) => Number(String(id).replace(/^R/, ''));

/** Registry keys look like 's1.5.09'; returns a Set of '1.5.9'. */
function shippedLessons(registryText) {
  const out = new Set();
  for (const m of registryText.matchAll(/'s(\d+)\.(\d+)\.(\d+)'/g)) out.add(`${+m[1]}.${+m[2]}.${+m[3]}`);
  return out;
}

/** The end of the last time range in the Beats section ("30–36" or "30-36 s"), in seconds. */
function beatsEnd(body) {
  const start = body.indexOf('## Beats');
  if (start < 0) return null;
  const next = body.indexOf('\n## ', start + 1);
  const section = body.slice(start, next < 0 ? undefined : next);
  let end = null;
  for (const m of section.matchAll(/\|\s*(\d+)\s*[–-]\s*(\d+)\s*s?\s*\|/g)) end = Math.max(end ?? 0, Number(m[2]));
  return end;
}

/**
 * Checks all scripts together. `scripts` is [{ file, meta, body }]; `shipped` a Set of lesson ids;
 * `titleOf(lessonId)` returns the app's lesson title or undefined. Returns a list of problem strings.
 */
function checkScripts(scripts, shipped, titleOf) {
  const problems = [];
  const sorted = [...scripts].sort((a, b) => idNum(a.meta.id) - idNum(b.meta.id));
  const ids = new Set();
  for (const { file, meta, body } of sorted) {
    const where = `${file}:`;
    for (const k of REQUIRED) if (!(k in meta)) problems.push(`${where} missing frontmatter field "${k}"`);
    if (!/^R\d{3}$/.test(meta.id ?? '')) problems.push(`${where} id "${meta.id}" should look like R001`);
    else if (!file.startsWith(meta.id + '-')) problems.push(`${where} file name should start with "${meta.id}-"`);
    if (ids.has(meta.id)) problems.push(`${where} id ${meta.id} is used twice`);
    ids.add(meta.id);
    if (meta.status && !STATUS.includes(meta.status)) problems.push(`${where} status "${meta.status}" is not one of ${STATUS.join(', ')}`);
    if (meta.context && !CONTEXTS.includes(meta.context)) problems.push(`${where} context "${meta.context}" is not in the list (README: Life contexts)`);
    if (meta.comic_device && !DEVICES.includes(meta.comic_device)) problems.push(`${where} comic_device "${meta.comic_device}" is not in the list (README: Comic devices)`);
    if (meta.hook_type && !HOOKS.includes(meta.hook_type)) problems.push(`${where} hook_type "${meta.hook_type}" is not in the list (README: Hooks)`);
    if (meta.lesson && !shipped.has(meta.lesson)) problems.push(`${where} lesson ${meta.lesson} isn't registered in src/lessons/registry.ts, so the app doesn't ship it`);
    else if (meta.lesson) {
      const t = titleOf(meta.lesson);
      if (t && meta.lesson_title && t !== meta.lesson_title) problems.push(`${where} lesson_title "${meta.lesson_title}" should be "${t}"`);
    }
    if (meta.id && meta.utm_campaign !== `slip_${meta.id}`) problems.push(`${where} utm_campaign should be slip_${meta.id}`);
    for (const s of SECTIONS) if (!body.includes(s)) problems.push(`${where} missing section "${s}"`);
    const end = beatsEnd(body);
    if (end === null || end < 30 || end > 40) problems.push(`${where} beats end at ${end ?? '?'} s; a reel runs 30–40 s including the end card`);
  }
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      const a = sorted[i].meta, b = sorted[j].meta;
      const wa = norm(a.slip_wrong), wb = norm(b.slip_wrong);
      if (wa && wb && (wa === wb || (Math.min(wa.length, wb.length) >= 8 && (wa.includes(wb) || wb.includes(wa)))))
        problems.push(`${b.id}: slip "${b.slip_wrong}" repeats ${a.id} "${a.slip_wrong}"`);
      if (a.lesson && a.lesson === b.lesson) {
        if (idNum(b.id) - idNum(a.id) < LESSON_GAP) problems.push(`${b.id}: lesson ${b.lesson} was used by ${a.id}; wait ${LESSON_GAP} reels before using it again`);
        if (a.context === b.context) problems.push(`${b.id}: lesson ${b.lesson} with context ${b.context} repeats ${a.id}`);
      }
    }
  }
  for (const key of ['context', 'comic_device']) {
    for (let i = 0; i + WINDOW <= sorted.length; i++) {
      const win = sorted.slice(i, i + WINDOW);
      const counts = {};
      for (const s of win) counts[s.meta[key]] = (counts[s.meta[key]] ?? 0) + 1;
      for (const [v, n] of Object.entries(counts))
        if (n > MAX_IN_WINDOW) problems.push(`${win[0].meta.id}–${win[WINDOW - 1].meta.id}: ${key} "${v}" appears ${n} times in ${WINDOW} reels (max ${MAX_IN_WINDOW})`);
    }
  }
  return [...new Set(problems)];
}

/** Approved and posted reels need a scene file (poses + cutaway) so the studio can render them. */
function missingScenes(scripts, hasScene) {
  return scripts
    .filter(({ meta }) => meta.status && meta.status !== 'draft' && !hasScene(meta.id))
    .map(({ file, meta }) => `${file}: status is ${meta.status} but marketing/reels/scenes/${meta.id}.json is missing`);
}

const cell = (s) => String(s ?? '').replace(/\|/g, '\\|');

/** The generated registry table, one row per script in id order. */
function registryTable(scripts) {
  const rows = [...scripts]
    .sort((a, b) => idNum(a.meta.id) - idNum(b.meta.id))
    .map(({ file, meta: m }) => `| [${m.id}](scripts/${file}) | ${cell(m.lesson)} ${cell(m.lesson_title)} | ${cell(m.slip_wrong)} → ${cell(m.slip_right)} | ${cell(m.context)} | ${cell(m.comic_device)} | ${cell(m.hook_type)} | ${cell(m.status)} | ${cell(m.posted_on)} |`);
  return ['| Reel | Lesson | Slip → fix | Context | Comic device | Hook | Status | Posted |', '|---|---|---|---|---|---|---|---|', ...rows].join('\n');
}

function loadScripts(dir = SCRIPTS_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => ({ file, ...parseScript(fs.readFileSync(path.join(dir, file), 'utf8')) }));
}

function titleOf(lessonId) {
  const f = path.join(CONTENT_DIR, lessonId.replace(/\./g, '-') + '.json');
  if (!fs.existsSync(f)) return undefined;
  return JSON.parse(fs.readFileSync(f, 'utf8')).topic?.title;
}

function main(argv) {
  const scripts = loadScripts();
  const shipped = shippedLessons(fs.readFileSync(LESSON_REGISTRY, 'utf8'));
  if (argv.includes('--unused')) {
    const used = new Set(scripts.map((s) => s.meta.lesson));
    const order = (id) => id.split('.').map(Number);
    const free = [...shipped].filter((id) => !used.has(id)).sort((a, b) => {
      const x = order(a), y = order(b);
      return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    });
    console.log(`${free.length} shipped lessons have no reel yet:`);
    for (const id of free) console.log(`  ${id} ${titleOf(id) ?? ''}`);
    return 0;
  }
  const problems = checkScripts(scripts, shipped, titleOf);
  problems.push(...missingScenes(scripts, (id) => fs.existsSync(path.join(SCENES_DIR, `${id}.json`))));
  if (argv.includes('--write-registry')) {
    const text = fs.readFileSync(REGISTRY_MD, 'utf8');
    const i = text.indexOf(MARKER);
    if (i < 0) throw new Error(`${path.relative(ROOT, REGISTRY_MD)} has no marker line: ${MARKER}`);
    fs.writeFileSync(REGISTRY_MD, `${text.slice(0, i + MARKER.length)}\n\n${registryTable(scripts)}\n`);
    console.log(`Updated ${path.relative(ROOT, REGISTRY_MD)} (${scripts.length} reels).`);
  }
  if (problems.length) {
    console.log(`${problems.length} problem(s) in ${scripts.length} reel scripts:`);
    for (const p of problems) console.log(`  - ${p}`);
    return 1;
  }
  console.log(`${scripts.length} reel scripts: no problems found.`);
  return 0;
}

module.exports = { parseScript, norm, shippedLessons, beatsEnd, checkScripts, missingScenes, registryTable };

if (require.main === module) process.exitCode = main(process.argv.slice(2));
