// Builds the Play Store screenshots: marketing/creatives/play-store/raw/*.png → out/*.png (1080×1920, opaque).
//   npm run creatives:store                 (from the repo root) every slide; all raws must exist
//   npm run creatives:store -- 2 5          only slides 2 and 5
//   npm run creatives:store -- --preview    missing raws drawn as placeholders, written to preview/ instead
//   npm run creatives:store -- --only=16x9  just one orientation (9x16 → out/, 16x9 → out-16x9/); both by default
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { captionProblems, phoneScale, type Slide, type StoreShotProps } from '../src/store/slides.ts';

const STUDIO = path.join(import.meta.dirname, '..');
export const STORE_DIR = path.join(STUDIO, '..', '..', 'creatives', 'play-store');
const remotion = path.join(STUDIO, 'node_modules', '.bin', 'remotion');
const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { cwd: STUDIO, stdio: ['ignore', 'inherit', 'inherit'] });

export function loadSlides(): Slide[] {
  return JSON.parse(readFileSync(path.join(STORE_DIR, 'slides.json'), 'utf8')).slides;
}

/** Width and height from a PNG's IHDR chunk. */
export function pngSize(file: string): { w: number; h: number } {
  const b = readFileSync(file);
  if (b.toString('latin1', 1, 4) !== 'PNG') throw new Error(`${file} is not a PNG`);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

const fail = (msg: string): never => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

if (process.argv[1] === import.meta.filename) {
  const args = process.argv.slice(2);
  const preview = args.includes('--preview');
  const slides = loadSlides();
  const problems = slides.flatMap(captionProblems);
  if (problems.length) fail(problems.join('\n  '));
  const picked = args.filter((a) => /^\d+$/.test(a)).map(Number);
  const todo = slides.map((s, i) => ({ s, n: i + 1 })).filter(({ n }) => !picked.length || picked.includes(n));
  const missing = todo.filter(({ s }) => !existsSync(path.join(STORE_DIR, 'raw', s.raw)));
  if (missing.length && !preview) fail(`missing raw screenshots (capture them, or use --preview):\n  ${missing.map(({ s }) => `raw/${s.raw}: ${s.screen}`).join('\n  ')}`);

  const only = args.find((a) => a.startsWith('--only='))?.slice(7);
  const formats = ([
    { name: '9x16', comp: 'StoreShot', wide: false, dir: preview ? 'preview' : 'out' },
    { name: '16x9', comp: 'StoreShotWide', wide: true, dir: preview ? 'preview-16x9' : 'out-16x9' },
  ] as const).filter((f) => !only || f.name === only);
  if (!formats.length) fail('--only must be 9x16 or 16x9');
  const pub = path.join(STUDIO, 'public', 'store');
  const propsDir = path.join(STUDIO, '.cache', 'props');
  for (const d of [pub, propsDir, ...formats.map((f) => path.join(STORE_DIR, f.dir))]) mkdirSync(d, { recursive: true });

  for (const { s, n } of todo) {
    const raw = path.join(STORE_DIR, 'raw', s.raw);
    let props: StoreShotProps = { slide: s, src: null, rawW: 1080, rawH: 2400 };
    if (existsSync(raw)) {
      const { w, h } = pngSize(raw);
      copyFileSync(raw, path.join(pub, s.raw));
      props = { slide: s, src: `store/${s.raw}`, rawW: w, rawH: h };
    }
    // One phone size for the whole set (not just the slides picked), fitted to the slide with the tallest caption.
    props.phoneK = phoneScale(slides, props.rawW, props.rawH);
    for (const fmt of formats) {
      const propsFile = path.join(propsDir, `store-${n}-${fmt.name}.json`);
      writeFileSync(propsFile, JSON.stringify({ ...props, wide: fmt.wide }));
      const outDir = path.join(STORE_DIR, fmt.dir);
      const tmp = path.join(outDir, `.${s.raw}`);
      const final = path.join(outDir, s.raw);
      run(remotion, ['still', 'src/index.ts', fmt.comp, tmp, `--props=${propsFile}`, '--frame=0', '--image-format=png', '--log=error']);
      // Play rejects screenshots with an alpha channel: flatten to 24-bit RGB.
      run('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-pix_fmt', 'rgb24', final]);
      rmSync(tmp, { force: true });
      console.log(`✓ ${path.relative(path.join(STORE_DIR, '..', '..', '..'), final)}${props.src ? '' : '  (placeholder)'}`);
    }
  }
  // Feature graphic (1024×500, required by Play): the Kuhedu "Learn" lockup and "Grammar Made Easy by Kuhedu".
  copyFileSync(path.join(STORE_DIR, '..', '..', '..', 'assets', 'brand', 'learn-logo.png'), path.join(pub, 'learn-logo.png'));
  const fgTmp = path.join(STORE_DIR, '.feature-graphic.png');
  const fg = path.join(STORE_DIR, 'feature-graphic.png');
  run(remotion, ['still', 'src/index.ts', 'FeatureGraphic', fgTmp, '--frame=0', '--image-format=png', '--log=error']);
  run('ffmpeg', ['-v', 'error', '-y', '-i', fgTmp, '-pix_fmt', 'rgb24', fg]);
  rmSync(fgTmp, { force: true });
  console.log(`✓ ${path.relative(path.join(STORE_DIR, '..', '..', '..'), fg)}`);
}
