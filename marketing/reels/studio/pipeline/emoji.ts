// Noto Emoji SVGs (Apache-2.0, github.com/googlefonts/noto-emoji) for cutaway gags, fetched once into public/emoji/.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export const EMOJI_DIR = path.join(import.meta.dirname, '..', 'public', 'emoji');
const BASE = 'https://raw.githubusercontent.com/googlefonts/noto-emoji/main/2D/svg/';

/** Noto's file name for an emoji: emoji_u1f9cd_200d_2642.svg (variation selectors dropped). */
export function notoName(emoji: string): string {
  const cps = [...emoji].map((c) => c.codePointAt(0)!).filter((cp) => cp !== 0xfe0f);
  return `emoji_u${cps.map((cp) => cp.toString(16).padStart(4, '0')).join('_')}.svg`;
}

/** Downloads any missing emoji and returns { emoji: fileName }. */
export async function ensureEmoji(list: string[]): Promise<Record<string, string>> {
  mkdirSync(EMOJI_DIR, { recursive: true });
  const map: Record<string, string> = {};
  for (const e of new Set(list)) {
    const name = notoName(e);
    const file = path.join(EMOJI_DIR, name);
    if (!existsSync(file)) {
      const res = await fetch(BASE + name);
      if (!res.ok) throw new Error(`Noto Emoji has no ${name} for "${e}" (HTTP ${res.status}). Pick another emoji.`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    }
    map[e] = name;
  }
  return map;
}
