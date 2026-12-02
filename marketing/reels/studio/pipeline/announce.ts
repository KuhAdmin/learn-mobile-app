// "We're live on Google Play" announcement stills → marketing/creatives/announcements/live-on-play-{9x16,16x9}.png
//   npm run creatives:announce        (from the repo root)
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { LiveOnPlayProps } from '../src/announce/LiveOnPlay.tsx';
import { loadSocial } from './social.ts';
import { STORE_DIR, pngSize } from './store.ts';

const STUDIO = path.join(import.meta.dirname, '..');
const ROOT = path.join(STUDIO, '..', '..', '..');
const OUT = path.join(ROOT, 'marketing', 'creatives', 'announcements');
const remotion = path.join(STUDIO, 'node_modules', '.bin', 'remotion');
const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { cwd: STUDIO, stdio: ['ignore', 'inherit', 'inherit'] });

const pub = path.join(STUDIO, 'public', 'announce');
mkdirSync(pub, { recursive: true });
mkdirSync(OUT, { recursive: true });
copyFileSync(path.join(ROOT, 'assets', 'brand', 'learn-logo.png'), path.join(pub, 'learn-logo.png'));
const raw = path.join(STORE_DIR, 'raw', '01-path.png');
copyFileSync(raw, path.join(pub, '01-path.png'));
const { w, h } = pngSize(raw);
const props: LiveOnPlayProps = { screen: 'announce/01-path.png', rawW: w, rawH: h, social: loadSocial() };
const propsFile = path.join(STUDIO, '.cache', 'announce.json');
mkdirSync(path.dirname(propsFile), { recursive: true });
writeFileSync(propsFile, JSON.stringify(props));

for (const [comp, name] of [['LiveOnPlay', 'live-on-play-9x16.png'], ['LiveOnPlayWide', 'live-on-play-16x9.png']]) {
  const tmp = path.join(OUT, `.${name}`);
  const final = path.join(OUT, name);
  run(remotion, ['still', 'src/index.ts', comp, tmp, `--props=${propsFile}`, '--frame=0', '--image-format=png', '--log=error']);
  // No alpha, so every platform takes it.
  run('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-pix_fmt', 'rgb24', final]);
  rmSync(tmp, { force: true });
  console.log(`✓ ${path.relative(ROOT, final)}`);
}
