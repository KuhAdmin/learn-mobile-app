/**
 * Lesson pictures come from the CDN (Cloudflare R2), so the app stays small. Each picture has an immutable URL
 * with a fingerprint of its bytes (`npm run art:publish` writes `art-manifest.ts` and uploads the files):
 *   <artBaseUrl>/lessons/<lesson>/<name>.<hash8>.webp
 * expo-image keeps downloaded pictures on disk; `art-prefetch.ts` fetches the next lessons' pictures ahead.
 * Only the bundled starter lesson (1.1.1) still `require`s its pictures.
 */
import Constants from 'expo-constants';
import type { ImageSource } from 'expo-image';

import { ART_HASH } from './art-manifest';

/** `app.json` → `expo.extra.artBaseUrl`; change it there to move the pictures (e.g. to a custom domain). */
const FALLBACK_BASE = 'https://pub-ef9b364bdc5b4fe6a6e9d6f6c75c7606.r2.dev';
export const ART_BASE_URL: string = String(Constants.expoConfig?.extra?.artBaseUrl ?? FALLBACK_BASE).replace(/\/+$/, '');

/** '1-2-1/pizza.webp' → '…/lessons/1-2-1/pizza.3fa9c2d1.webp' (same rule as scripts/art-publish.js). */
export function remoteArtUrl(path: string, base: string = ART_BASE_URL): string {
  const hash = ART_HASH[path];
  if (!hash) throw new Error(`lesson picture "${path}" isn't published: run  npm run art:publish`);
  return `${base}/lessons/${path.replace(/\.webp$/i, `.${hash}.webp`)}`;
}

/**
 * An expo-image source for a published lesson picture. The URL itself is the cache key (it changes whenever the
 * picture does), so `Image.prefetch(url)` and the shown picture share one cached copy.
 */
export function remoteArt(path: string): ImageSource {
  return { uri: remoteArtUrl(path) };
}
