// Reads the "Follow us" usernames from marketing/reels/studio/.env.social (committed; not secret).
// SOCIAL_ENV_FILE points at another file, for previews.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseEnv } from 'node:util';
import { socialFrom, type Social } from '../src/brand/social.ts';

export const SOCIAL_ENV = path.join(import.meta.dirname, '..', '.env.social');

let warned = false;

export function loadSocial(file = process.env.SOCIAL_ENV_FILE || SOCIAL_ENV): Social[] {
  const env = existsSync(file) ? (parseEnv(readFileSync(file, 'utf8')) as Record<string, string>) : {};
  const social = socialFrom(env);
  if (!social.length && !warned) {
    warned = true;
    console.warn('  ! Follow-us row hidden: fill in usernames in marketing/reels/studio/.env.social');
  }
  return social;
}
