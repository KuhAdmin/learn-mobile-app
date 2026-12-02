// Social accounts for the "Follow us" row (pure; shared by the renderer and the pipeline).
// Usernames come from marketing/reels/studio/.env.social, read by pipeline/social.ts.

export const PLATFORMS = ['instagram', 'youtube', 'linkedin', 'x', 'facebook'] as const;
export type Platform = (typeof PLATFORMS)[number];
export type Social = { platform: Platform; handle: string };

export const ENV_KEY: Record<Platform, string> = {
  instagram: 'SOCIAL_INSTAGRAM',
  youtube: 'SOCIAL_YOUTUBE',
  linkedin: 'SOCIAL_LINKEDIN',
  x: 'SOCIAL_X',
  facebook: 'SOCIAL_FACEBOOK',
};

/** A username from whatever was pasted: "@learn", "learn", or a profile URL. Empty when blank. */
export function normaliseHandle(raw: string | undefined): string {
  let h = (raw ?? '').trim();
  if (!h) return '';
  h = h.replace(/^https?:\/\//i, '').replace(/^www\./i, '');
  // instagram.com/x, youtube.com/@x, x.com/x, twitter.com/x, facebook.com/x, linkedin.com/company/x, linkedin.com/in/x
  const url = h.match(/^(?:[a-z]+\.)?(?:instagram|youtube|x|twitter|facebook|linkedin)\.com\/(?:company\/|in\/|c\/|user\/)?([^/?#]+)/i);
  if (url) h = url[1];
  return h.replace(/^@+/, '').replace(/\/+$/, '').trim();
}

/** Filled-in platforms, in display order. */
export function socialFrom(env: Record<string, string | undefined>): Social[] {
  return PLATFORMS.flatMap((platform) => {
    const handle = normaliseHandle(env[ENV_KEY[platform]]);
    return handle ? [{ platform, handle }] : [];
  });
}

/** What to print under the icons: one shared "@handle" when every platform uses the same one. */
export function handleLabels(social: Social[]): { shared: string | null; each: string[] } {
  const all = new Set(social.map((s) => s.handle.toLowerCase()));
  if (social.length > 1 && all.size === 1) return { shared: `@${social[0].handle}`, each: [] };
  return { shared: null, each: social.map((s) => `@${s.handle}`) };
}

// ---- Follow-us block geometry (pure, so callers can stack it and tests can check it) ----
const HEAD = 34 + 18; // heading + gap
export const LIST_CHIP = 64;
const LIST_ROW = LIST_CHIP + 14;

/** Height of the block, so callers can stack it. 0 when hidden. */
export function followHeight(social: Social[], size = 96): number {
  if (!social.length) return 0;
  const { shared, each } = handleLabels(social);
  if (shared || social.length === 1) return HEAD + size + 18 + 40;
  return HEAD + each.length * LIST_ROW - 14;
}

