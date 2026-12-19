/**
 * The rules of a listening attempt, kept apart from the native speech module so they're unit tested
 * (`src/skills/speech.ts` applies them):
 * - when a read-aloud has ended: after a pause in the learner's voice, not a pause in the recogniser's output;
 * - which Android engine to ask for: Google's on-device one when it has English, the most reliable for long
 *   readings;
 * - which failures are worth one automatic retry, and how long to let a closed session settle first.
 */

/** A `volumechange` level (-2…10) above this is the learner's voice; below is room noise or silence. */
export const VOICE_LEVEL = 2;

export const PAUSE_RULES = {
  /** Quiet this long, after some words were heard, ends the reading. */
  quietMs: 3000,
  /**
   * The same, when the phone reports no microphone level and only the text can show the learner is still
   * talking. Longer, because recognisers send text in bursts, seconds apart.
   */
  textOnlyMs: 6000,
  /** Nothing heard for this long after starting (or after the last sound): stop and say so. */
  nothingHeardMs: 8000,
};

export interface PauseClock {
  startedAt: number;
  /** Last time the microphone level showed voice. */
  lastVoiceAt: number | null;
  /** Last time new text arrived. */
  lastTextAt: number | null;
  /** Whether the phone reports microphone levels at all. */
  hasLevels: boolean;
}

export const newPauseClock = (now: number): PauseClock => ({ startedAt: now, lastVoiceAt: null, lastTextAt: null, hasLevels: false });

/** Notes a microphone level. */
export function hearLevel(c: PauseClock, level: number, now: number): PauseClock {
  return { ...c, hasLevels: true, lastVoiceAt: level > VOICE_LEVEL ? now : c.lastVoiceAt };
}

/** Notes new text from the recogniser. */
export const hearText = (c: PauseClock, now: number): PauseClock => ({ ...c, lastTextAt: now });

/** Whether to keep listening: `stop` once the learner has paused for long enough, or never started. */
export function pauseDecision(c: PauseClock, now: number, rules = PAUSE_RULES): 'listen' | 'stop' {
  if (c.lastTextAt === null) return now - Math.max(c.startedAt, c.lastVoiceAt ?? 0) >= rules.nothingHeardMs ? 'stop' : 'listen';
  const lastSign = c.hasLevels ? Math.max(c.lastTextAt, c.lastVoiceAt ?? 0) : c.lastTextAt;
  return now - lastSign >= (c.hasLevels ? rules.quietMs : rules.textOnlyMs) ? 'stop' : 'listen';
}

/** Whether the on-device engine has English installed (`installedLocales` spell it en-US, en_US or en-us). */
export function hasEnglishModel(installed: string[], lang = 'en-US'): boolean {
  const want = lang.toLowerCase().replace('_', '-');
  return installed.some((l) => l.toLowerCase().replace('_', '-') === want);
}

/**
 * Failures that usually pass if the attempt is simply started again: the service is still closing the last
 * session (`busy`, `client`) or the audio wasn't ready yet.
 */
export const RETRYABLE = new Set(['busy', 'client', 'audio-capture', 'too-many-requests']);

/** How long a closed session needs before the next one starts, so the service doesn't answer "busy". */
export const SETTLE_MS = 400;

/** How long to wait before starting, given when the last session ended. */
export const settleDelay = (lastEndedAt: number, now: number) => Math.max(0, lastEndedAt + SETTLE_MS - now);
