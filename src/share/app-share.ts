/**
 * "Share the app": one entry, on the Profile tab, through the phone's own share sheet (WhatsApp, Gmail, SMS,
 * Telegram…). The message is a short invite with the Play Store link and never carries learner data. Nothing is
 * saved. The link's referrer tag makes installs from shares their own source in the Play Console.
 */
import { Platform, Share } from 'react-native';

/** The published Android package id (`app.json` → `expo.android.package`); never changes. */
export const ANDROID_PACKAGE = 'com.kuhedu.learnenglishbitbybit';

export const PLAY_STORE_URL =
  `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}` +
  `&referrer=${encodeURIComponent('utm_source=app_share&utm_medium=share_sheet')}`;

export interface AppShareContent {
  /** The email subject, where the chosen app has one. */
  title: string;
  /** The invite, with the link inside it: Android ignores a separate URL. */
  message: string;
}

export function appShareContent(): AppShareContent {
  return {
    title: 'Learn English grammar with me',
    message:
      'I’m learning English grammar with Learn: Grammar Made Easy by Kuhedu. ' +
      `Short, friendly lessons with practice. Try it free: ${PLAY_STORE_URL}`,
  };
}

export type ShareOutcome = 'shared' | 'dismissed' | 'failed';

/** Opens the share sheet. Never throws: a phone that can't share reports `failed`. */
export async function shareApp(): Promise<ShareOutcome> {
  const { title, message } = appShareContent();
  try {
    const res = await Share.share(
      Platform.OS === 'ios' ? { title, message, url: PLAY_STORE_URL } : { title, message },
      { dialogTitle: 'Share Learn', subject: title },
    );
    return res.action === Share.dismissedAction ? 'dismissed' : 'shared';
  } catch {
    return 'failed';
  }
}
