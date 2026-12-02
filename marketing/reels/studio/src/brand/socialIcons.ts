// Platform glyphs for the "Follow us" row.
// Icons: Font Awesome Free brand icons by Fonticons, Inc., CC BY 4.0 (https://fontawesome.com/license/free).
// The shapes are used as published; only their colour follows our branding (the platforms' own guidelines allow
// their glyph in a single colour to point to an account).
import { faFacebookF, faInstagram, faLinkedinIn, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';
import type { Platform } from './social';

type Def = { icon: [number, number, unknown, unknown, string | string[]] };
const glyph = (d: Def) => ({ w: d.icon[0], h: d.icon[1], path: ([] as string[]).concat(d.icon[4]).join(' ') });

export const ICONS: Record<Platform, { w: number; h: number; path: string }> = {
  instagram: glyph(faInstagram as unknown as Def),
  youtube: glyph(faYoutube as unknown as Def),
  linkedin: glyph(faLinkedinIn as unknown as Def),
  x: glyph(faXTwitter as unknown as Def),
  facebook: glyph(faFacebookF as unknown as Def),
};

export const LABEL: Record<Platform, string> = { instagram: 'Instagram', youtube: 'YouTube', linkedin: 'LinkedIn', x: 'X', facebook: 'Facebook' };
