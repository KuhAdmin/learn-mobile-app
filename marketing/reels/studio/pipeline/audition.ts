// Kokoro voice audition: R001's opening exchange in each candidate Kokoro voice, written to marketing/reels/out/voices/.
//   npm run audition
import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { synthesizeKokoro } from './tts.ts';

const OUT = path.join(import.meta.dirname, '..', '..', 'out', 'voices');
const JUNE = ['af_heart', 'af_bella', 'bf_emma'];
const JAY = ['am_michael', 'am_puck', 'bm_george'];
const juneLine = 'Welcome to Slip Happens! Tell us about you.';
const jayLine = 'Hi everyone, myself Jay! Myself a designer, myself a big coffee fan.';

mkdirSync(OUT, { recursive: true });
for (const [who, voices, line] of [['june', JUNE, juneLine], ['jay', JAY, jayLine]] as const) {
  for (const v of voices) {
    const t = Date.now();
    copyFileSync(await synthesizeKokoro(line, v), path.join(OUT, `${who}-${v}.wav`));
    console.log(`${who}-${v}.wav  (${Date.now() - t} ms)`);
  }
}
console.log(`\nListen in ${OUT}`);
