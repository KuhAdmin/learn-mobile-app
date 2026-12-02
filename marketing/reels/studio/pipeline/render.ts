// Renders reels to marketing/reels/out/<id>.mp4.
//   npm run reels:render -- R001            (from the repo root)
//   npm run reels:render -- R001 R002 R003
//   npm run reels:render -- --all          every script that has a scene file
//   also writes out/covers/<id>.png (frame 0: episode + title) for uploading as the cover
//   add --stills to also write key frames to out/stills/<id>/ for a quick visual check
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
import { build, fail } from './build.ts';
import { SCENES_DIR, allScriptIds } from './script.ts';

const STUDIO = path.join(import.meta.dirname, '..');
const OUT = path.join(STUDIO, '..', 'out');
const remotion = path.join(STUDIO, 'node_modules', '.bin', 'remotion');
const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { cwd: STUDIO, stdio: ['ignore', 'inherit', 'inherit'] });

async function renderOne(id: string, stills: boolean) {
  const { propsFile, props } = await build(id);
  mkdirSync(OUT, { recursive: true });
  const raw = path.join(OUT, `${id}.raw.mp4`);
  const final = path.join(OUT, `${id}.mp4`);
  run(remotion, ['render', 'src/index.ts', 'Reel', raw, `--props=${propsFile}`, '--codec=h264', '--crf=18', '--concurrency=2', '--log=error']);
  // Loudness to the platforms' target (about -14 LUFS), video copied untouched.
  run('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', `${final}.tmp.mp4`]);
  renameSync(`${final}.tmp.mp4`, final);
  rmSync(raw, { force: true });
  // Frame 0 is the cover (episode + title). Save it for platforms that take an uploaded cover; no alpha.
  const covers = path.join(OUT, 'covers');
  mkdirSync(covers, { recursive: true });
  run('ffmpeg', ['-v', 'error', '-y', '-i', final, '-frames:v', '1', '-pix_fmt', 'rgb24', path.join(covers, `${id}.png`)]);
  if (stills) {
    const dir = path.join(OUT, 'stills', id);
    mkdirSync(dir, { recursive: true });
    const marks = props.rows.map((r) => r.from + Math.min(r.frames - 1, 20));
    for (const [i, frame] of marks.entries()) {
      run('ffmpeg', ['-v', 'error', '-y', '-ss', String(frame / 30), '-i', final, '-frames:v', '1', '-vf', 'scale=540:-1', path.join(dir, `row-${String(i).padStart(2, '0')}.png`)]);
    }
  }
  console.log(`✓ ${path.relative(path.join(STUDIO, '..', '..', '..'), final)}`);
}

const args = process.argv.slice(2);
const stills = args.includes('--stills');
const ids = args.includes('--all') ? allScriptIds().filter((id) => existsSync(path.join(SCENES_DIR, `${id}.json`))) : args.filter((a) => /^R\d+$/.test(a));
if (!ids.length) fail('usage: npm run reels:render -- R001 [R002 …] [--all] [--stills]');
for (const id of ids) await renderOne(id, stills).catch(fail);
