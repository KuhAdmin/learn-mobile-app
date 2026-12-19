/**
 * Speech to text for "Use it" speaking tasks, through expo-speech-recognition (the phone's own speech
 * service). The native module isn't in Expo Go, so it's loaded inside a try/catch: where it's missing, or the
 * phone has no recogniser, `speechAvailable()` is false and the speaking step falls back to typing what
 * the learner said, checked the same way.
 *
 * The audio is kept in a temp file for "Play yours" (`recordingOptions.persist`); nothing is uploaded or saved.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

type SpeechModule = typeof import('expo-speech-recognition');

let speech: SpeechModule | null = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  speech = require('expo-speech-recognition') as SpeechModule;
} catch {
  speech = null; // Expo Go, web, or tests: no native module
}

/** Whether this phone can turn speech into text here. */
export function speechAvailable(): boolean {
  try {
    return !!speech && speech.ExpoSpeechRecognitionModule.isRecognitionAvailable();
  } catch {
    return false;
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
   * Keep listening through short pauses (reading a passage aloud), and stop after `pauseMs` without a new
   * word. Without it, the recogniser stops at the learner's first pause.
   */
  continuous?: boolean;
  pauseMs?: number;
}

const IDLE: SpeechState = { status: 'idle', transcript: '', uri: null, segments: [] };

/** One speaking attempt at a time: `start` listens until the learner pauses (or taps `stop`). */
export function useSpeech(contextualStrings: string[] = [], { continuous = false, pauseMs = 3000 }: SpeechOptions = {}) {
  const [state, setState] = useState<SpeechState>(IDLE);
  const live = useRef(true);
  const words = useRef(contextualStrings);
  useEffect(() => {
    words.current = contextualStrings;
  }, [contextualStrings]);
  // Continuous Android results arrive in chunks, each final in turn; iOS repeats the whole text so far.
  const finals = useRef('');
  // The recogniser's events go to every listener in the app: only the attempt this hook started may use them.
  const active = useRef(false);
  const pause = useRef<ReturnType<typeof setTimeout> | null>(null);
  const opts = useRef({ continuous, pauseMs });
  const clearPause = () => {
    if (pause.current) clearTimeout(pause.current);
    pause.current = null;
  };

  useEffect(() => {
    live.current = true;
    const mod = speech?.ExpoSpeechRecognitionModule;
    if (!mod) return;
    const set = (patch: Partial<SpeechState>) => live.current && setState((s) => ({ ...s, ...patch }));
    const subs = [
      mod.addListener('result', (e) => {
        if (!active.current) return;
        const best = e.results[0];
        const text = best?.transcript ?? '';
        if (!opts.current.continuous) return set({ transcript: text });
        const chunked = Platform.OS === 'android';
        const transcript = chunked ? `${finals.current} ${text}`.trim() : text;
        if (e.isFinal && chunked) finals.current = transcript;
        const timings = (best?.segments ?? []).map((g) => ({ word: g.segment, startMs: g.startTimeMillis, endMs: g.endTimeMillis }));
        live.current &&
          setState((s) => ({
            ...s,
            transcript,
            segments: e.isFinal && timings.length ? (chunked ? [...s.segments, ...timings] : timings) : s.segments,
          }));
        // A pause of `pauseMs` without a new word ends the reading.
        clearPause();
        pause.current = setTimeout(() => {
          try {
            mod.stop();
          } catch {
            // already stopped
          }
        }, opts.current.pauseMs);
      }),
      mod.addListener('audioend', (e) => active.current && set({ uri: e.uri })),
      mod.addListener('end', () => {
        if (!active.current) return;
        active.current = false;
        clearPause();
        if (live.current) setState((s) => ({ ...s, status: s.status === 'listening' ? 'done' : s.status }));
      }),
      mod.addListener('error', (e) => {
        const status = active.current ? speechErrorStatus(e.error) : null;
        if (status) set({ status });
      }),
    ];
    return () => {
      live.current = false;
      clearPause();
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
    setState({ ...IDLE, status: 'listening' });
    finals.current = '';
    active.current = true;
    const { continuous: keepGoing, pauseMs: wait } = opts.current;
    mod.start({
      lang: 'en-US',
      interimResults: true,
      continuous: keepGoing,
      ...(keepGoing ? { androidIntentOptions: { EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS: wait } } : {}),
      addsPunctuation: true,
      contextualStrings: words.current,
      recordingOptions: { persist: true },
    });
  }, []);

  const stop = useCallback(() => {
    clearPause();
    try {
      speech?.ExpoSpeechRecognitionModule.stop();
    } catch {
      // already stopped
    }
  }, []);

  const reset = useCallback(() => setState(IDLE), []);
  return { ...state, start, stop, reset };
}
