// Text-to-speech for Slip Happens. Two providers, chosen in voices.json:
//   - elevenlabs: ElevenLabs v3 over its API. Understands audio tags such as [excited] or [laughs] for natural,
//     expressive delivery. Two keys, in the environment or studio/.env.local:
//       ELEVENLABS_API_KEY            the free key: Slip Happens reels
//       ELEVENLABS_API_KEY_PLAYSTORE  the paid (commercial) key: Play Store content, e.g. the explainer video
//     Which one a pipeline uses is its `use` (see USE_KEY); clips made with one key are never reused for the other.
//   - kokoro: local Kokoro-82M (Apache-2.0) via kokoro-js. Free and offline, but flat. Audio tags are removed.
// Every line is cached by provider + model + voice + settings + text, so re-renders never re-synthesise.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const STUDIO = path.join(import.meta.dirname, '..');
export const CACHE_DIR = path.join(STUDIO, '.cache', 'tts');
const KOKORO_MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX';

export type Speaker = 'June' | 'Jay';
export type VoiceConfig = {
  provider: 'elevenlabs' | 'kokoro';
  elevenlabs: { model: string; stability?: number; June: string; Jay: string };
  kokoro: { speed?: number; June: string; Jay: string };
};

export function loadVoices(): VoiceConfig {
  const cfg = JSON.parse(readFileSync(path.join(STUDIO, 'voices.json'), 'utf8')) as VoiceConfig;
  // One-off override without editing the file: REEL_VOICES=kokoro npm run reels:render -- R001
  const override = process.env.REEL_VOICES;
  if (override === 'kokoro' || override === 'elevenlabs') cfg.provider = override;
  return cfg;
}

/** Audio tags are square-bracketed directions: "[excited] Hi!" */
export const stripTags = (s: string) => s.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();

/** Stable cache key for one spoken line. */
export function cacheKey(...parts: (string | number | undefined)[]): string {
  return createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 24);
}

/** Mono 16-bit PCM WAV bytes from float samples in [-1, 1]. */
export function encodeWav(samples: Float32Array, sampleRate: number): Buffer {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  return buf;
}

/** Reads a mono 16-bit PCM WAV, walking the chunks to find "fmt " and "data". */
export function decodeWav(buf: Buffer): { samples: Float32Array; sampleRate: number } {
  let sampleRate = 0;
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    if (id === 'fmt ') sampleRate = buf.readUInt32LE(off + 12);
    if (id === 'data') {
      const n = Math.floor(Math.min(size, buf.length - off - 8) / 2);
      const samples = new Float32Array(n);
      for (let i = 0; i < n; i++) samples[i] = buf.readInt16LE(off + 8 + i * 2) / 32768;
      return { samples, sampleRate };
    }
    off += 8 + size + (size % 2);
  }
  throw new Error('WAV has no data chunk');
}

// ---------- Kokoro ----------
type Kokoro = { generate(text: string, o: { voice: string; speed?: number }): Promise<{ audio: Float32Array; sampling_rate: number }> };
let kokoroModel: Promise<Kokoro> | null = null;
function kokoro(): Promise<Kokoro> {
  kokoroModel ??= import('kokoro-js').then(({ KokoroTTS }) =>
    KokoroTTS.from_pretrained(KOKORO_MODEL, { dtype: 'q8', device: 'cpu' }) as unknown as Promise<Kokoro>);
  return kokoroModel;
}

/** Kokoro with an explicit voice name (used by the audition script too). */
export async function synthesizeKokoro(text: string, voice: string, speed = 1): Promise<string> {
  mkdirSync(CACHE_DIR, { recursive: true });
  const plain = stripTags(text);
  const file = path.join(CACHE_DIR, `${cacheKey('kokoro', KOKORO_MODEL, voice, speed, plain)}.wav`);
  if (existsSync(file)) return file;
  const out = await (await kokoro()).generate(plain, { voice, speed });
  writeFileSync(file, encodeWav(out.audio, out.sampling_rate));
  return file;
}

// ---------- ElevenLabs ----------
/** What the audio is for. Play Store content is advertising, so it must come from the paid (commercial) key. */
export type Use = 'reels' | 'playstore';
export const USE_KEY: Record<Use, string> = { reels: 'ELEVENLABS_API_KEY', playstore: 'ELEVENLABS_API_KEY_PLAYSTORE' };

export function elevenKey(use: Use = 'reels'): string {
  const name = USE_KEY[use];
  const envFile = path.join(STUDIO, '.env.local');
  if (!process.env[name] && existsSync(envFile)) process.loadEnvFile(envFile);
  const key = process.env[name]?.trim();
  if (!key) throw new Error(`${name} is not set. Put it in marketing/reels/studio/.env.local (it starts with sk_)${use === 'reels' ? ', or set "provider": "kokoro" in voices.json' : ''}.`);
  return key;
}

/** Cache identity: reels keep their original keys; other uses are tagged so a clip from one key never serves another. */
export const elevenCacheParts = (use: Use, model: string, voice: string, stability: number, text: string) =>
  use === 'reels' ? ['elevenlabs', model, voice, stability, text] : ['elevenlabs', `key:${use}`, model, voice, stability, text];

/**
 * Trims silence off both ends (keeping a breath) and shortens any pause inside the line to 0.4 s.
 * ElevenLabs pads clips and slow tags stretch pauses, which made reels drag past 45 s.
 */
export const TIGHTEN =
  'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse,' +
  'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,areverse,' +
  'silenceremove=stop_periods=-1:stop_duration=0.45:stop_threshold=-45dB:stop_silence=0.4';

function tighten(raw: string): string {
  const out = raw.replace(/\.wav$/, '.tight.wav');
  if (!existsSync(out)) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-af', TIGHTEN, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', '-map_metadata', '-1', '-fflags', '+bitexact', out]);
  }
  return out;
}

async function synthesizeEleven(text: string, voice: string, model: string, stability: number, use: Use): Promise<string> {
  mkdirSync(CACHE_DIR, { recursive: true });
  // The raw clip is cached as returned (paid for once); the tightened copy is derived from it.
  const file = path.join(CACHE_DIR, `${cacheKey(...elevenCacheParts(use, model, voice, stability, text))}.wav`);
  if (existsSync(file)) return tighten(file);
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': elevenKey(use), 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: model, voice_settings: { stability } }),
  });
  if (!res.ok) {
    const body = await res.text();
    let msg = body;
    try {
      const d = JSON.parse(body).detail;
      msg = typeof d === 'string' ? d : d?.message ?? body;
    } catch { /* keep raw body */ }
    throw new Error(`ElevenLabs ${res.status}: ${msg}`);
  }
  const mp3 = `${file}.mp3`;
  writeFileSync(mp3, Buffer.from(await res.arrayBuffer()));
  // Plain 44.1 kHz mono 16-bit WAV for the mouth envelope and Remotion.
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', '-map_metadata', '-1', '-fflags', '+bitexact', file]);
  rmSync(mp3, { force: true });
  return tighten(file);
}

/**
 * Synthesises one line for a speaker with the configured provider and returns the cached WAV path.
 * `use` picks the ElevenLabs key: 'reels' (free key) or 'playstore' (paid key; never falls back to Kokoro or the free key).
 */
export function synthesize(text: string, who: Speaker, cfg: VoiceConfig = loadVoices(), use: Use = 'reels'): Promise<string> {
  if (use === 'playstore' && cfg.provider !== 'elevenlabs') throw new Error('Play Store content must be voiced with ElevenLabs (paid key); unset REEL_VOICES.');
  if (cfg.provider === 'elevenlabs') {
    const e = cfg.elevenlabs;
    return synthesizeEleven(text, e[who], e.model, e.stability ?? 0.5, use);
  }
  return synthesizeKokoro(text, cfg.kokoro[who], cfg.kokoro.speed ?? 1);
}
