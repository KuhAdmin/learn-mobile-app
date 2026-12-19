import { describe, expect, it } from '@jest/globals';

import appJson from '../../../app.json';
import { ANDROID_PACKAGE, appShareContent, PLAY_STORE_URL } from '../app-share';

describe('app share', () => {
  const { title, message } = appShareContent();
  const shown = `${title} ${message.replace(PLAY_STORE_URL, '')}`;

  it('links to the published Play Store listing', () => {
    expect(ANDROID_PACKAGE).toBe(appJson.expo.android.package);
    const url = new URL(PLAY_STORE_URL);
    expect(url.host).toBe('play.google.com');
    expect(url.searchParams.get('id')).toBe(appJson.expo.android.package);
    expect(message).toContain(PLAY_STORE_URL);
  });

  it('tags installs from shares for the Play Console', () => {
    expect(new URL(PLAY_STORE_URL).searchParams.get('referrer')).toBe('utm_source=app_share&utm_medium=share_sheet');
  });

  it('uses the brand tagline and never the old name', () => {
    expect(shown).toContain('Grammar Made Easy by Kuhedu');
    expect(shown).not.toMatch(/bit\s*by\s*bit/i);
  });
});
