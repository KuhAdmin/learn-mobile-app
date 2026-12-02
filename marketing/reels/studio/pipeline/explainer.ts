// Builds and renders the explainer video from the 8 Play Store screens, in 9:16 and 16:9.
//   npm run creatives:explainer                (from the repo root)
//   npm run creatives:explainer -- --stills    also write one still per beat and a contact sheet per layout
// Voice: ElevenLabs with the paid key (ELEVENLABS_API_KEY_PLAYSTORE), voices from voices.json, cached apart from the reels. Output: marketing/creatives/explainer/out/.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { FPS, timeline, type BeatProps, type ExplainerProps, type Focus, type Tap } from '../src/explainer/layout.ts';
import { captionProblems, type Accent, type Slide } from '../src/store/slides.ts';
import { ensureSfx } from './sfx.ts';
import { loadSocial } from './social.ts';
import { STORE_DIR, loadSlides, pngSize } from './store.ts';
import { decodeWav, loadVoices, stripTags, synthesize, type Speaker } from './tts.ts';

const STUDIO = path.join(import.meta.dirname, '..');
const ROOT = path.join(STUDIO, '..', '..', '..');
export const EXPLAINER_DIR = path.join(STUDIO, '..', '..', 'creatives', 'explainer');
const remotion = path.join(STUDIO, 'node_modules', '.bin', 'remotion');
const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { cwd: STUDIO, stdio: ['ignore', 'inherit', 'inherit'] });

export type ScriptBeat =
  | { kind: 'hook' | 'end'; say: string; caption: string; sub: string; accent: Accent }
  | { slide: number; say: string; focus?: Focus; tap?: Tap };
export type ExplainerScript = { voice: Speaker; beats: ScriptBeat[] };

export function loadScript(): ExplainerScript {
  return JSON.parse(readFileSync(path.join(EXPLAINER_DIR, 'script.json'), 'utf8'));
}

/** Past this the zoom pushes the app's 24 dp side margins off the screen and cuts words. */
export const MAX_ZOOM = 1.12;

/** Problems with the script: unknown slides, points outside the screenshot, store-policy words. */
export function scriptProblems(script: ExplainerScript, slides: Slide[], rawSize = { w: 1080, h: 2400 }): string[] {
  const out: string[] = [];
  const inside = (p: { x: number; y: number }) => p.x >= 0 && p.y >= 0 && p.x <= rawSize.w && p.y <= rawSize.h;
  script.beats.forEach((b, i) => {
    const at = `beat ${i + 1}`;
    if (!stripTags(b.say)) out.push(`${at}: empty voice line`);
    if ('slide' in b) {
      if (!slides[b.slide - 1]) out.push(`${at}: no slide ${b.slide} in slides.json`);
      if (b.focus && (!inside(b.focus) || b.focus.scale < 1 || b.focus.scale > MAX_ZOOM)) out.push(`${at}: focus outside the screen, or zoom past ${MAX_ZOOM}× (it would crop the app's side margins)`);
      if (b.tap && (!inside(b.tap) || b.tap.at < 0 || b.tap.at > 0.8)) out.push(`${at}: tap outside the screen or too late`);
    } else {
      out.push(...captionProblems({ raw: at, screen: '', caption: b.caption, sub: b.sub, accent: b.accent }));
    }
  });
  if (script.beats[0] && 'slide' in script.beats[0]) out.push('the first beat should be the hook');
  return out;
}

const fail = (msg: string): never => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

async function build(): Promise<{ propsFile: string; props: ExplainerProps }> {
  const script = loadScript();
  const slides = loadSlides();
  const problems = scriptProblems(script, slides);
  if (problems.length) fail(problems.join('\n  '));

  const pub = path.join(STUDIO, 'public', 'explainer');
  mkdirSync(pub, { recursive: true });
  // The brand logo is the Kuhedu "Learn" lockup (learn-logo.png). BitbyBit (app-logo.png) and the old Learn wordmark are discontinued.
  copyFileSync(path.join(ROOT, 'assets', 'brand', 'learn-logo.png'), path.join(pub, 'learn-logo.png'));

  const voices = loadVoices();
  const parts: Omit<BeatProps, 'from' | 'frames' | 'voiceAt' | 'voiceFrames'>[] = [];
  const secs: number[] = [];
  for (const [i, b] of script.beats.entries()) {
    // Play Store content: the paid ElevenLabs key (commercial licence), never the free reels key.
    const wav = await synthesize(b.say, script.voice, voices, 'playstore');
    const { samples, sampleRate } = decodeWav(readFileSync(wav));
    secs.push(samples.length / sampleRate);
    const audio = `explainer/voice-${String(i).padStart(2, '0')}.wav`;
    copyFileSync(wav, path.join(STUDIO, 'public', audio));
    if ('slide' in b) {
      const s = slides[b.slide - 1];
      const raw = path.join(STORE_DIR, 'raw', s.raw);
      if (!existsSync(raw)) fail(`missing ${raw}: capture the store screenshots first`);
      const { w, h } = pngSize(raw);
      copyFileSync(raw, path.join(pub, s.raw));
      parts.push({ kind: 'screen', caption: s.caption, sub: s.sub, accent: s.accent, audio, src: `explainer/${s.raw}`, rawW: w, rawH: h, focus: b.focus, tap: b.tap });
    } else {
      parts.push({ kind: b.kind, caption: b.caption, sub: b.sub, accent: b.accent, audio });
    }
  }
  const { slots, total } = timeline(parts.map((p, i) => ({ kind: p.kind, seconds: secs[i] })));
  const beats: BeatProps[] = parts.map((p, i) => ({ ...p, ...slots[i] }));

  // Light sound design from the reels' synthesised set: a soft whoosh on each screen change, a pop on taps, a chime on the end card.
  ensureSfx();
  const sfx: ExplainerProps['sfx'] = [];
  beats.forEach((b, i) => {
    if (i > 0 && b.kind !== 'end') sfx.push({ src: 'sfx/whoosh.wav', from: Math.max(0, b.from - 6), volume: 0.18 });
    if (b.tap) sfx.push({ src: 'sfx/pop.wav', from: b.from + Math.round(b.tap.at * b.frames), volume: 0.4 });
    if (b.kind === 'end') sfx.push({ src: 'sfx/chime.wav', from: b.from + 4, volume: 0.3 });
  });

  const props: ExplainerProps = { beats, sfx, total, social: loadSocial() };
  const propsDir = path.join(STUDIO, '.cache', 'props');
  mkdirSync(propsDir, { recursive: true });
  const propsFile = path.join(propsDir, 'explainer.json');
  writeFileSync(propsFile, JSON.stringify(props, null, 2));
  console.log(`  ${beats.length} beats, ${(total / FPS).toFixed(1)} s`);
  return { propsFile, props };
}

function renderOne(comp: 'Explainer' | 'ExplainerWide', name: string, propsFile: string, props: ExplainerProps, stills: boolean) {
  const out = path.join(EXPLAINER_DIR, 'out');
  mkdirSync(out, { recursive: true });
  const raw = path.join(out, `${name}.raw.mp4`);
  const final = path.join(out, `${name}.mp4`);
  run(remotion, ['render', 'src/index.ts', comp, raw, `--props=${propsFile}`, '--codec=h264', '--crf=18', '--concurrency=2', '--log=error']);
  run('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', `${final}.tmp.mp4`]);
  renameSync(`${final}.tmp.mp4`, final);
  rmSync(raw, { force: true });
  if (stills) {
    const dir = path.join(out, 'stills', name);
    mkdirSync(dir, { recursive: true });
    const files: string[] = [];
    props.beats.forEach((b, i) => {
      const file = path.join(dir, `beat-${String(i).padStart(2, '0')}.png`);
      run('ffmpeg', ['-v', 'error', '-y', '-ss', String((b.from + b.frames * 0.75) / FPS), '-i', final, '-frames:v', '1', '-vf', 'scale=iw/2:-1', file]);
      files.push(file);
    });
    const cols = comp === 'Explainer' ? 5 : 2;
    const rows = Math.ceil(files.length / cols);
    // xstack's grid needs every cell filled: pad with blank frames.
    while (files.length < cols * rows) {
      const blank = path.join(dir, `blank-${files.length}.png`);
      run('ffmpeg', ['-v', 'error', '-y', '-i', files[0], '-vf', 'drawbox=c=white:t=fill', '-frames:v', '1', blank]);
      files.push(blank);
    }
    run('ffmpeg', ['-v', 'error', '-y', ...files.flatMap((f) => ['-i', f]), '-filter_complex', `${files.map((_, i) => `[${i}]`).join('')}xstack=inputs=${files.length}:grid=${cols}x${rows}`, '-frames:v', '1', path.join(out, 'stills', `${name}-sheet.png`)]);
  }
  console.log(`✓ ${path.relative(ROOT, final)}`);
}

if (process.argv[1] === import.meta.filename) {
  const stills = process.argv.includes('--stills');
  const { propsFile, props } = await build().catch((e) => fail(e instanceof Error ? e.message : String(e)));
  renderOne('Explainer', 'learn-explainer-9x16', propsFile, props, stills);
  renderOne('ExplainerWide', 'learn-explainer-16x9', propsFile, props, stills);
}
