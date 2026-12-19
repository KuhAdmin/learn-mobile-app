import { describe, expect, it } from '@jest/globals';

import { hasEnglishModel, hearLevel, hearText, newPauseClock, pauseDecision, PAUSE_RULES, RETRYABLE, settleDelay, SETTLE_MS, VOICE_LEVEL } from '../listening';

const VOICE = VOICE_LEVEL + 3;
const QUIET = VOICE_LEVEL - 3;

describe('pauseDecision', () => {
  it('keeps listening while the learner is still talking, however long the text takes to arrive', () => {
    let c = hearText(newPauseClock(0), 1000);
    // No new text for 5 s, but the microphone hears the voice throughout: a slow recogniser, not a pause.
    for (let t = 1000; t <= 6000; t += 100) c = hearLevel(c, VOICE, t);
    expect(pauseDecision(c, 6100)).toBe('listen');
    expect(pauseDecision(c, 6000 + PAUSE_RULES.quietMs - 1)).toBe('listen');
    expect(pauseDecision(c, 6000 + PAUSE_RULES.quietMs)).toBe('stop');
  });

  it('stops 3 s after the voice goes quiet', () => {
    let c = hearText(newPauseClock(0), 1000);
    c = hearLevel(c, VOICE, 2000);
    c = hearLevel(c, QUIET, 2500); // quiet levels don't count as voice
    expect(pauseDecision(c, 2000 + PAUSE_RULES.quietMs - 1)).toBe('listen');
    expect(pauseDecision(c, 2000 + PAUSE_RULES.quietMs)).toBe('stop');
  });

  it('counts late text as a sign the reading is still going', () => {
    let c = hearLevel(hearText(newPauseClock(0), 1000), VOICE, 1000);
    c = hearText(c, 3500); // the engine finalises a phrase after the voice stopped
    expect(pauseDecision(c, 4100)).toBe('listen');
    expect(pauseDecision(c, 3500 + PAUSE_RULES.quietMs)).toBe('stop');
  });

  it('waits longer when the phone reports no microphone level', () => {
    const c = hearText(newPauseClock(0), 1000);
    expect(pauseDecision(c, 1000 + PAUSE_RULES.quietMs)).toBe('listen');
    expect(pauseDecision(c, 1000 + PAUSE_RULES.textOnlyMs)).toBe('stop');
  });

  it('gives up when nothing is heard, but not while there is voice and no text yet', () => {
    expect(pauseDecision(newPauseClock(0), PAUSE_RULES.nothingHeardMs - 1)).toBe('listen');
    expect(pauseDecision(newPauseClock(0), PAUSE_RULES.nothingHeardMs)).toBe('stop');
    const talking = hearLevel(newPauseClock(0), VOICE, 7000);
    expect(pauseDecision(talking, PAUSE_RULES.nothingHeardMs + 1000)).toBe('listen');
  });
});

describe('hasEnglishModel', () => {
  it('accepts the ways Android spells the locale', () => {
    expect(hasEnglishModel(['en-US'])).toBe(true);
    expect(hasEnglishModel(['de-DE', 'en_US'])).toBe(true);
    expect(hasEnglishModel(['en-us'])).toBe(true);
    expect(hasEnglishModel(['en-GB', 'hi-IN'])).toBe(false);
    expect(hasEnglishModel([])).toBe(false);
  });
});

describe('retry and settle', () => {
  it('retries only failures that pass on a fresh start', () => {
    expect(RETRYABLE.has('busy')).toBe(true);
    expect(RETRYABLE.has('client')).toBe(true);
    expect(RETRYABLE.has('not-allowed')).toBe(false);
    expect(RETRYABLE.has('language-not-supported')).toBe(false);
  });

  it('waits for the last session to settle, and no longer', () => {
    expect(settleDelay(1000, 1100)).toBe(SETTLE_MS - 100);
    expect(settleDelay(1000, 1000 + SETTLE_MS + 5)).toBe(0);
    expect(settleDelay(0, 99999)).toBe(0);
  });
});
