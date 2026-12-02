// Sound effects, synthesised with ffmpeg so there is nothing to license. Generated once into public/sfx/.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

export const SFX_DIR = path.join(import.meta.dirname, '..', 'public', 'sfx');

const PI2 = '2*PI';
/** name → ffmpeg -f lavfi source graph. Each is short, mono, 44.1 kHz. */
const RECIPES: Record<string, string> = {
  scratch: `aevalsrc='0.55*sin(${PI2}*t*(260+700*sin(${PI2}*6*t)))*(1-t/0.5)+0.25*(random(0)*2-1)*(1-t/0.5)':d=0.5:s=44100,lowpass=f=3500,highpass=f=180`,
  ding: `aevalsrc='0.5*sin(${PI2}*1568*t)*exp(-4*t)+0.25*sin(${PI2}*2349*t)*exp(-6*t)+0.12*sin(${PI2}*3136*t)*exp(-9*t)':d=1.4:s=44100`,
  sting: `aevalsrc='0.45*(sin(${PI2}*f*t)+0.35*sin(${PI2}*2*f*t)+0.15*sin(${PI2}*3*f*t))*if(lt(t,0.36),1,exp(-3*(t-0.36)))':d=1.3:s=44100`
    .replace(/f\*t/g, '(if(lt(t,0.12),523,if(lt(t,0.24),659,784)))*t'),
  'sting-tail': `aevalsrc='0.25*(sin(${PI2}*784*t)+sin(${PI2}*988*t)+0.6*sin(${PI2}*1175*t))*exp(-2.2*t)':d=1.8:s=44100`,
  boing: `aevalsrc='0.6*sin(${PI2}*t*(180+90*sin(${PI2}*9*t)*exp(-2*t)))*exp(-3*t)':d=0.9:s=44100`,
  pop: `aevalsrc='0.7*sin(${PI2}*t*(1100-5000*t))*exp(-28*t)':d=0.16:s=44100`,
  whoosh: `anoisesrc=d=0.6:c=pink:a=0.6:r=44100,bandpass=f=1400:width_type=o:w=1.5,afade=t=in:d=0.28,afade=t=out:st=0.3:d=0.3`,
  thud: `aevalsrc='0.9*sin(${PI2}*t*(90-60*t))*exp(-11*t)+0.2*(random(0)*2-1)*exp(-40*t)':d=0.45:s=44100,lowpass=f=900`,
  chime: `aevalsrc='0.3*sin(${PI2}*1047*t)*exp(-2.5*t)+0.3*if(gt(t,0.09),sin(${PI2}*1319*(t-0.09))*exp(-2.5*(t-0.09)),0)+0.3*if(gt(t,0.18),sin(${PI2}*1568*(t-0.18))*exp(-2.5*(t-0.18)),0)':d=1.6:s=44100`,
  buzzer: `aevalsrc='0.22*(sgn(sin(${PI2}*140*t))+0.5*sgn(sin(${PI2}*147*t)))':d=0.55:s=44100,lowpass=f=2200,afade=t=out:st=0.45:d=0.1`,
  beep: `aevalsrc='0.4*sin(${PI2}*1000*t)*(lt(t,0.12)+gt(t,0.2)*lt(t,0.32))':d=0.4:s=44100`,
  trombone: `aevalsrc='0.35*(sin(${PI2}*p*t)+0.5*sin(${PI2}*2*p*t)+0.25*sin(${PI2}*3*p*t))*if(lt(t,1.3),1,exp(-4*(t-1.3)))':d=1.9:s=44100`
    .replace(/p\*t/g, '(if(lt(t,0.35),311,if(lt(t,0.7),294,if(lt(t,1.05),277,262+6*sin(2*PI*6*t)))))*t'),
};

/** Keyword → effect. The script's SFX column is free text ("comic boing", "lift ding"). First match wins. */
const KEYWORDS: [RegExp, string][] = [
  [/scratch/, 'scratch'],
  [/sting tail|tail/, 'sting-tail'],
  [/sting/, 'sting'],
  [/trombone|descending|sad/, 'trombone'],
  [/boing|wobble|squeak|spring|gulp/, 'boing'],
  [/whoosh|swoosh|hiss|spray|flutter|rustle|unroll|flip/, 'whoosh'],
  [/thud|crash|bump|drum|dun|stamp|thunder/, 'thud'],
  [/chime|doorbell|music box|sparkle|magic|jingle/, 'chime'],
  [/buzz|horn|honk/, 'buzzer'],
  [/beep|robot|power|battery/, 'beep'],
  [/ding|ping|bell|till/, 'ding'],
  [/pop|message|puff|clink|tick|scribble|marker|tiptoe|pizzicato/, 'pop'],
];

export function sfxFor(text: string): string | null {
  for (const [re, name] of KEYWORDS) if (re.test(text)) return name;
  return null;
}

/** Writes any missing effect files and returns the directory. */
export function ensureSfx(): string {
  mkdirSync(SFX_DIR, { recursive: true });
  for (const [name, graph] of Object.entries(RECIPES)) {
    const out = path.join(SFX_DIR, `${name}.wav`);
    if (existsSync(out)) continue;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', graph, '-ac', '1', '-ar', '44100', out]);
  }
  return SFX_DIR;
}
