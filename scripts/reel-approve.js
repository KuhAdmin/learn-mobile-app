#!/usr/bin/env node
// Marks reels approved after you've watched them:  npm run reels:approve -- R004 [R005 …]
// draft → approved only (a posted reel is left alone), then refreshes the registry like reels:check --write-registry.
const { execFileSync } = require('node:child_process');
const { existsSync, readdirSync, readFileSync, writeFileSync } = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const REELS = path.join(ROOT, 'marketing', 'reels');
const SCRIPTS = path.join(REELS, 'scripts');

/** Returns the script text with status: draft → approved, or null if it isn't a draft. */
function approve(text) {
  const end = text.indexOf('\n---', 4);
  const head = text.slice(0, end);
  if (!/^status:\s*"?draft"?\s*$/m.test(head)) return null;
  return head.replace(/^status:.*$/m, 'status: approved') + text.slice(end);
}

function main(ids) {
  if (!ids.length) {
    console.error('usage: npm run reels:approve -- R004 [R005 …]   (watch out/R###.mp4 first)');
    process.exit(1);
  }
  let changed = 0;
  for (const id of ids) {
    if (!/^R\d{3}$/.test(id)) throw new Error(`"${id}" isn't a reel id (R001, R002, …)`);
    const name = readdirSync(SCRIPTS).find((n) => n.startsWith(`${id}-`) && n.endsWith('.md'));
    if (!name) throw new Error(`no script for ${id} in marketing/reels/scripts/`);
    if (!existsSync(path.join(REELS, 'out', `${id}.mp4`))) throw new Error(`${id} isn't rendered yet (no out/${id}.mp4): render and watch it first`);
    const file = path.join(SCRIPTS, name);
    const next = approve(readFileSync(file, 'utf8'));
    if (next === null) {
      console.log(`${id}: not a draft, left as is`);
      continue;
    }
    writeFileSync(file, next);
    changed++;
    console.log(`${id}: approved. Upload it with  npm run reels:upload -- ${id}`);
  }
  if (changed) execFileSync('node', [path.join(__dirname, 'reel-check.js'), '--write-registry'], { cwd: ROOT, stdio: 'inherit' });
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    console.error(`✗ ${e.message}`);
    process.exit(1);
  }
}
module.exports = { approve };
