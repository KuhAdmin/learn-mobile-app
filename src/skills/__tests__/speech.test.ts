import { describe, expect, it } from '@jest/globals';

import { speechAvailable, speechErrorStatus } from '../speech';

describe('speechErrorStatus', () => {
  it('ignores the cancel a closing step sends, so the next step is not switched to typing', () => {
    expect(speechErrorStatus('aborted')).toBeNull();
  });

  it('switches to typing only when speech to text can never work here', () => {
    expect(speechErrorStatus('not-allowed')).toBe('denied');
    expect(speechErrorStatus('service-not-allowed')).toBe('unavailable');
    expect(speechErrorStatus('language-not-supported')).toBe('unavailable');
  });

  it('lets the learner try again after a failed attempt', () => {
    for (const code of ['busy', 'client', 'network', 'audio-capture', 'too-many-requests', 'interrupted', 'something-new'])
      expect(speechErrorStatus(code)).toBe('error');
    expect(speechErrorStatus('no-speech')).toBe('done');
    expect(speechErrorStatus('speech-timeout')).toBe('done');
  });

  it('has no recogniser in tests (no native module)', () => {
    expect(speechAvailable()).toBe(false);
  });
});
