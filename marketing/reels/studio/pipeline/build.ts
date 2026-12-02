// Builds the Remotion props for one reel: voices, timing, mouth shapes, cards, cutaways and sound effects.
//   node pipeline/build.ts R001   → writes .cache/props/R001.json
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Cutaway, JayPose, JunePose, ReelProps, RowProps, SfxCue } from '../src/types.ts';
import { ensureEmoji } from './emoji.ts';
import { SCENES_DIR, loadScript, speakable, type Row } from './script.ts';
import { ensureSfx, sfxFor } from './sfx.ts';
import { loadSocial } from './social.ts';
import { CUTAWAY_HOLD_S, FIX_HOLD_S, FPS, frameRms, layout, mouthLevels, seconds } from './timing.ts';
import { decodeWav, loadVoices, stripTags, synthesize } from './tts.ts';
import { episodeOf } from '../src/coverLayout.ts';

const STUDIO = path.join(import.meta.dirname, '..');
const ROOT = path.join(STUDIO, '..', '..', '..');
export const PROPS_DIR = path.join(STUDIO, '.cache', 'props');

/** `say` is the line as the voice should perform it, with audio tags: "[excited] Hi everyone, myself Jay!". */
export type SceneRow = { june?: JunePose; jay?: JayPose; cutaway?: Cutaway; banner?: string | null; say?: string };
export type Scene = { rows: (SceneRow | null)[] };
/** Words only (lower case, letters, digits, apostrophes): to check a tagged `say` still matches its caption. */
export const words = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/'(?![a-z])|(?<![a-z])'/g, ' ').split(/\s+/).filter(Boolean).join(' ');

/** "✗ Myself Jay → ✓ I'm Jay · Card: Myself needs I…" → its three parts, or null. */
export function parseFixCard(onScreen: string): { wrong: string; right: string; rule: string } | null {
  const m = /✗\s*(.+?)\s*→\s*✓\s*(.+?)\s*(?:·\s*Card:\s*(.+))?$/.exec(onScreen.trim());
  if (!m) return null;
  return { wrong: m[1].trim(), right: m[2].trim(), rule: (m[3] ?? '').trim() };
}

/** The on-screen banner for a non-fix row: the text, minus a leading "On screen:". */
export const bannerOf = (onScreen: string) => onScreen.replace(/^on screen:\s*/i, '').trim() || undefined;

function loadScene(id: string, rows: Row[]): Scene {
  const file = path.join(SCENES_DIR, `${id}.json`);
  if (!existsSync(file)) {
    console.warn(`! no scene file ${path.relative(ROOT, file)}: using default poses, no cutaway`);
    return { rows: rows.map(() => null) };
  }
  const scene = JSON.parse(readFileSync(file, 'utf8')) as Scene;
  if (scene.rows.length !== rows.length) {
    throw new Error(`${id}.json has ${scene.rows.length} rows but the Beats table has ${rows.length}`);
  }
  return scene;
}

export async function build(id: string): Promise<{ propsFile: string; props: ReelProps }> {
  const script = loadScript(id);
  const scene = loadScene(id, script.rows);
  const voices = loadVoices();

  // Per-reel public folder for voice clips (Remotion serves public/ via staticFile).
  const pubDir = path.join(STUDIO, 'public', 'reels', id);
  rmSync(pubDir, { recursive: true, force: true });
  mkdirSync(pubDir, { recursive: true });
  mkdirSync(path.join(STUDIO, 'public', 'brand'), { recursive: true });
  // Brand: the Kuhedu "Learn" lockup and its K mark (the BitbyBit app-logo.png is discontinued).
  for (const f of ['learn-logo.png', 'learn-mark.png']) copyFileSync(path.join(ROOT, 'assets', 'brand', f), path.join(STUDIO, 'public', 'brand', f));
  ensureSfx();

  // 1. Voices.
  const audio: { file?: string; secs: number; mouth: number[] }[] = [];
  for (const [i, r] of script.rows.entries()) {
    const text = r.who ? speakable(r.line) : '';
    if (!text) {
      audio.push({ secs: 0, mouth: [] });
      continue;
    }
    const say = scene.rows[i]?.say ?? text;
    if (words(stripTags(say)) !== words(text)) {
      throw new Error(`${id} row ${i}: "say" must speak the same words as the script line.\n  say:  ${stripTags(say)}\n  line: ${text}`);
    }
    const wav = await synthesize(say, r.who!, voices);
    const { samples, sampleRate } = decodeWav(readFileSync(wav));
    const name = `row-${String(i).padStart(2, '0')}.wav`;
    copyFileSync(wav, path.join(pubDir, name));
    audio.push({ file: `reels/${id}/${name}`, secs: seconds(samples, sampleRate), mouth: mouthLevels(frameRms(samples, sampleRate, FPS)) });
    process.stdout.write('.');
  }
  process.stdout.write('\n');

  // 2. Timing.
  const fixes = script.rows.map((r) => parseFixCard(r.onScreen));
  const { slots, total } = layout(
    script.rows.map((r, i) => ({
      beat: r.beat,
      seconds: audio[i].secs,
      endCard: r.endCard,
      hold: (fixes[i] ? FIX_HOLD_S : 0) + (scene.rows[i]?.cutaway ? CUTAWAY_HOLD_S : 0),
    })),
  );

  // 3. Rows.
  const rows: RowProps[] = script.rows.map((r, i) => {
    const s = scene.rows[i] ?? {};
    const fix = fixes[i] ?? undefined;
    const banner = s.banner === null ? undefined : s.banner ?? (fix ? undefined : bannerOf(r.onScreen));
    return {
      who: r.who,
      line: r.line,
      from: slots[i].from,
      frames: slots[i].frames,
      voiceFrames: slots[i].voiceFrames,
      audio: audio[i].file,
      mouth: audio[i].mouth,
      june: s.june ?? (r.who === 'June' ? 'talk' : 'listen'),
      jay: s.jay ?? (r.who === 'Jay' ? 'talk' : 'listen'),
      banner: r.endCard ? undefined : banner,
      fix: fix && { ...fix, rule: fix.rule || script.meta.rule_line },
      cutaway: s.cutaway,
      endCard: r.endCard,
    };
  });

  // 4. Sound effects: at the row start; the fix "ding" lands when the card flips.
  const sfx: SfxCue[] = [];
  const unknown: string[] = [];
  script.rows.forEach((r, i) => {
    for (const label of r.sfx) {
      const name = sfxFor(label);
      if (!name) {
        unknown.push(label);
        continue;
      }
      const at = fixes[i] && name === 'ding' ? slots[i].from + Math.round(FPS * 0.9) : slots[i].from;
      sfx.push({ src: `sfx/${name}.wav`, from: at, volume: name === 'scratch' ? 0.5 : name === 'sting-tail' ? 0.35 : 0.45 });
    }
  });
  if (unknown.length) console.warn(`! no sound for: ${[...new Set(unknown)].join(', ')}`);

  // 5. Emoji for cutaways.
  const emoji = await ensureEmoji(rows.flatMap((r) => r.cutaway?.items.map((it) => it.emoji).filter((e): e is string => !!e) ?? []));

  if (!script.meta.title?.trim()) fail(`${id}: the script needs a title (it's the cover)`);
  const cover = { episode: episodeOf(id), title: script.meta.title.trim() };
  const props: ReelProps = { id, title: script.meta.title, rows, sfx, total, emoji, cover, social: loadSocial() };
  const secs = total / FPS;
  if (secs < 30 || secs > 45) console.warn(`! ${id} runs ${secs.toFixed(1)} s (aim for 30–45 s)`);
  mkdirSync(PROPS_DIR, { recursive: true });
  const propsFile = path.join(PROPS_DIR, `${id}.json`);
  writeFileSync(propsFile, JSON.stringify(props));
  console.log(`${id}: ${rows.length} rows, ${secs.toFixed(1)} s → ${path.relative(ROOT, propsFile)}`);
  return { propsFile, props };
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const id = process.argv[2];
  if (!id) throw new Error('usage: node pipeline/build.ts R001');
  await build(id).catch(fail);
}

/** Prints only the message. (Kokoro's phonemizer rethrows uncaught errors with its whole minified source.) */
export function fail(e: unknown): never {
  console.error(`\n✗ ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}
