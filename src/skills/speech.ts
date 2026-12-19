/**
 * Speech to text for "Use it" speaking tasks, through expo-speech-recognition (the phone's own speech
 * service). The native module isn't in Expo Go, so it's loaded inside a try/catch: where it's missing, or the
 * phone has no recogniser, `speechAvailable()` is false and the speaking step falls back to typing what
 * the learner said, checked the same way.
 *
 * Reading aloud (`continuous`) is the hard case on Android, where engines differ from phone to phone. So:
 * - the reading ends after 3 s of quiet in the learner's *voice* (microphone level), not of the recogniser's
 *   text, which arrives in bursts (`src/skills/listening.ts`);
 * - a phrase the engine never finalises keeps its last text instead of vanishing;
 * - Google's on-device engine is used when it has English (`speechEngine`); otherwise the phone's default, and
 *   the step can offer the one-time model download (`downloadEnglishModel`);
 * - a new attempt waits for the last session to close, and a "busy" start is retried once.
 *
 * The audio is kept in a temp file for "Play yours" (`recordingOptions.persist`); nothing is uploaded or saved.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import {
  hasEnglishModel,
  hearLevel,
  hearText,
  newPauseClock,
  pauseDecision,
  RETRYABLE,
  SETTLE_MS,
  settleDelay,
  type PauseClock,
} from './listening';

type SpeechModule = typeof import('expo-speech-recognition');
type StartOptions = Parameters<SpeechModule['ExpoSpeechRecognitionModule']['start']>[0];

let speech: SpeechModule | null = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  speech = require('expo-speech-recognition') as SpeechModule;
} catch {
  speech = null; // Expo Go, web, or tests: no native module
}

const LANG = 'en-US';
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** When the last session (any step's) ended, so the next start can let the service settle. */
let lastEndedAt = 0;
try {
  speech?.ExpoSpeechRecognitionModule.addListener('end', () => {
    lastEndedAt = Date.now();
  });
} catch {
  // no native module
}

/** Whether this phone can turn speech into text here. */
export function speechAvailable(): boolean {
  try {
    return !!speech && speech.ExpoSpeechRecognitionModule.isRecognitionAvailable();
  } catch {
    return false;
  }
}

export interface SpeechEngine {
  /** Google's on-device engine, with English installed: used for every attempt. */
  onDevice: boolean;
  /** Android 13+ with an on-device engine but no English model: the model can be downloaded once. */
  canDownload: boolean;
}

const NO_ENGINE: SpeechEngine = { onDevice: false, canDownload: false };
let engine: Promise<SpeechEngine> | null = null;

/** Which engine to use, checked once per app run (and again after a model download). */
export function speechEngine(): Promise<SpeechEngine> {
  if (engine) return engine;
  const mod = speech?.ExpoSpeechRecognitionModule;
  if (!mod || Platform.OS !== 'android') return (engine = Promise.resolve(NO_ENGINE));
  const check = (async (): Promise<SpeechEngine> => {
    if (!mod.supportsOnDeviceRecognition() || Number(Platform.Version) < 33) return NO_ENGINE;
    const { installedLocales } = await mod.getSupportedLocales({});
    const onDevice = hasEnglishModel(installedLocales, LANG);
    return { onDevice, canDownload: !onDevice };
  })().catch(() => NO_ENGINE);
  // Some phones never answer the locale check: then use the default engine.
  return (engine = Promise.race([check, wait(2000).then(() => NO_ENGINE)]));
}

/** The engine, for showing the model download tip. */
export function useSpeechEngine(): SpeechEngine | null {
  const [value, setValue] = useState<SpeechEngine | null>(null);
  useEffect(() => {
    let on = true;
    speechEngine().then((e) => on && setValue(e));
    return () => {
      on = false;
    };
  }, []);
  return value;
}

/** Asks Android to download the on-device English model. Returns what happened, in the learner's words. */
export async function downloadEnglishModel(): Promise<string> {
  const mod = speech?.ExpoSpeechRecognitionModule;
  if (!mod) return 'Speech recognition isn’t available on this phone.';
  try {
    const { status } = await mod.androidTriggerOfflineModelDownload({ locale: LANG });
    engine = null; // check again on the next attempt
    if (status === 'download_success') return 'Downloaded. Your next reading uses it.';
    if (status === 'download_scheduled') return 'The download will finish when the phone is on Wi-Fi.';
    return 'Follow the steps on screen to download it.';
  } catch {
    return 'The download couldn’t start. You can still read aloud.';
  }
}

/**
 * - `denied`: no microphone or speech permission; `unavailable`: no recogniser for English on this phone. Both
 *   are lasting, so the step switches to typing.
 * - `error`: this attempt failed (busy, network, audio); the learner can tap and try again.
 */
export type SpeechStatus = 'idle' | 'listening' | 'done' | 'denied' | 'unavailable' | 'error';

/**
 * What a recogniser error means for the attempt, or null to ignore it. `aborted` is ours: it's sent when a step
 * closes and cancels listening, and must never reach the next step as a failure.
 */
export function speechErrorStatus(code: string): SpeechStatus | null {
  switch (code) {
    case 'aborted':
      return null;
    case 'not-allowed':
      return 'denied';
    case 'service-not-allowed':
    case 'language-not-supported':
      return 'unavailable';
    case 'no-speech':
    case 'speech-timeout':
      return 'done';
    default:
      return 'error';
  }
}

export interface SpeechState {
  status: SpeechStatus;
  /** What was heard so far (live while listening). */
  transcript: string;
  /** The recording of this attempt, for "Play yours". */
  uri: string | null;
  /** Word timings in the recording, when the recogniser gives them (iOS; Android 14+ on-device). */
  segments: WordTiming[];
}

export interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
}

export interface SpeechOptions {
  /**
   * Keep listening through short pauses (reading a passage aloud), and stop after 3 s of quiet
   * (`PAUSE_RULES`). Without it, the recogniser stops at the learner's first pause.
   */
  continuous?: boolean;
}

const IDLE: SpeechState = { status: 'idle', transcript: '', uri: null, segments: [] };

/** One speaking attempt at a time: `start` listens until the learner pauses (or taps `stop`). */
export function useSpeech(contextualStrings: string[] = [], { continuous = false }: SpeechOptions = {}) {
  const [state, setState] = useState<SpeechState>(IDLE);
  const live = useRef(true);
  const words = useRef(contextualStrings);
  useEffect(() => {
    words.current = contextualStrings;
  }, [contextualStrings]);
  const keepGoing = useRef(continuous);
  // Continuous Android results arrive phrase by phrase, each finalised in turn; iOS repeats the whole text.
  const finals = useRef('');
  const partial = useRef('');
  // The recogniser's events go to every listener in the app: only the attempt this hook started may use them.
  const active = useRef(false);
  // Bumped by every start and stop, so a start still waiting for the service to settle can tell it's stale.
  const attempt = useRef(0);
  const options = useRef<StartOptions | null>(null);
  const retried = useRef(false);
  const retrying = useRef(false);
  const clock = useRef<PauseClock>(newPauseClock(0));
  const ticker = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTicker = () => {
    if (ticker.current) clearInterval(ticker.current);
    ticker.current = null;
  };

  useEffect(() => {
    live.current = true;
    const mod = speech?.ExpoSpeechRecognitionModule;
    if (!mod) return;
    const set = (patch: Partial<SpeechState>) => live.current && setState((s) => ({ ...s, ...patch }));
    const chunked = Platform.OS === 'android';
    const subs = [
      mod.addListener('result', (e) => {
        if (!active.current) return;
        const best = e.results[0];
        const text = (best?.transcript ?? '').trim();
        if (!keepGoing.current) return set({ transcript: text });
        clock.current = hearText(clock.current, Date.now());
        let transcript = text;
        if (chunked) {
          if (e.isFinal) {
            finals.current = `${finals.current} ${text}`.trim();
            partial.current = '';
            transcript = finals.current;
          } else {
            partial.current = text;
            transcript = `${finals.current} ${text}`.trim();
          }
        }
        const timings = (best?.segments ?? []).map((g) => ({ word: g.segment, startMs: g.startTimeMillis, endMs: g.endTimeMillis }));
        if (live.current)
          setState((s) => ({
            ...s,
            transcript,
            segments: e.isFinal && timings.length ? (chunked ? [...s.segments, ...timings] : timings) : s.segments,
          }));
      }),
      // A phrase the engine couldn't finalise: keep what it showed, so those words don't vanish.
      mod.addListener('nomatch', () => {
        if (!active.current || !keepGoing.current || !chunked || !partial.current) return;
        finals.current = `${finals.current} ${partial.current}`.trim();
        partial.current = '';
      }),
      mod.addListener('volumechange', (e) => {
        if (active.current && keepGoing.current) clock.current = hearLevel(clock.current, e.value, Date.now());
      }),
      mod.addListener('audioend', (e) => active.current && set({ uri: e.uri })),
      mod.addListener('end', () => {
        if (!active.current) return;
        if (retrying.current) {
          // The failed start has closed: try once more, after the service settles.
          retrying.current = false;
          const mine = attempt.current;
          wait(SETTLE_MS).then(() => {
            if (mine === attempt.current && active.current && live.current && options.current) mod.start(options.current);
          });
          return;
        }
        active.current = false;
        stopTicker();
        if (live.current) setState((s) => ({ ...s, status: s.status === 'listening' ? 'done' : s.status }));
      }),
      mod.addListener('error', (e) => {
        if (!active.current) return;
        const nothingYet = !finals.current && !partial.current;
        if (RETRYABLE.has(e.error) && !retried.current && nothingYet) {
          retried.current = true;
          retrying.current = true;
          return;
        }
        const status = speechErrorStatus(e.error);
        if (status) set({ status });
      }),
    ];
    return () => {
      live.current = false;
      // A counter, not a rendered node: bumping it makes a start still waiting to begin give up.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      attempt.current++;
      stopTicker();
      subs.forEach((s) => s.remove());
      if (!active.current) return; // nothing of ours is running
      active.current = false;
      try {
        mod.abort();
      } catch {
        // nothing was running
      }
    };
  }, []);

  const start = useCallback(async () => {
    const mod = speech?.ExpoSpeechRecognitionModule;
    if (!mod) return setState({ ...IDLE, status: 'unavailable' });
    const perm = await mod.requestPermissionsAsync().catch(() => null);
    if (!perm?.granted) return setState({ ...IDLE, status: 'denied' });
    const mine = ++attempt.current;
    setState({ ...IDLE, status: 'listening' });
    finals.current = '';
    partial.current = '';
    retried.current = false;
    retrying.current = false;

    // Let the last session close, so the service doesn't answer "busy", and pick the engine.
    const [{ onDevice }] = await Promise.all([speechEngine(), wait(settleDelay(lastEndedAt, Date.now()))]);
    if (mine !== attempt.current || !live.current) return; // stopped or closed meanwhile
    const reading = keepGoing.current;
    options.current = {
      lang: LANG,
      interimResults: true,
      continuous: reading,
      addsPunctuation: true,
      contextualStrings: words.current,
      recordingOptions: { persist: true },
      ...(onDevice ? { requiresOnDeviceRecognition: true } : {}),
      ...(reading ? { volumeChangeEventOptions: { enabled: true, intervalMillis: 150 } } : {}),
    };
    active.current = true;
    clock.current = newPauseClock(Date.now());
    mod.start(options.current);

    if (reading) {
      stopTicker();
      ticker.current = setInterval(() => {
        if (!active.current || retrying.current) return;
        if (pauseDecision(clock.current, Date.now()) === 'stop') {
          stopTicker();
          try {
            mod.stop();
          } catch {
            // already stopped
          }
        }
      }, 250);
    }
  }, []);

  const stop = useCallback(() => {
    stopTicker();
    retrying.current = false; // a stop wins over a pending retry
    if (!active.current) {
      // Still waiting to start: cancel it.
      attempt.current++;
      setState((s) => (s.status === 'listening' ? { ...s, status: 'done' } : s));
      return;
    }
    try {
      speech?.ExpoSpeechRecognitionModule.stop();
    } catch {
      // already stopped
    }
  }, []);

  const reset = useCallback(() => setState(IDLE), []);
  return { ...state, start, stop, reset };
}
