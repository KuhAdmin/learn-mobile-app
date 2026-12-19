/**
 * Audio for "Use it" units: play recordings from the CDN, and record the learner for speaking practice.
 *
 * Recordings of the learner stay in memory for the session (a temp file the OS clears); nothing is uploaded
 * or saved. The microphone permission is asked on the first tap of Record, never earlier.
 */
import {
  requestRecordingPermissionsAsync,
  RecordingPresets,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { OutlineButton } from '@/components/Buttons';
import { space } from '@/theme/tokens';

/** Lets audio play with the phone on silent. Call once when a unit opens. */
export function preparePlayback(): void {
  setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false }).catch(() => {});
}

interface PlayButtonProps {
  /** URLs played one after another (a dialogue is one file per line). */
  urls: string[];
  label: string;
}

/** Plays `urls` in order; tapping again while playing stops. */
export function PlayButton({ urls, label }: PlayButtonProps) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const [at, setAt] = useState<number | null>(null);
  const urlsRef = useRef(urls);
  useEffect(() => {
    urlsRef.current = urls;
  }, [urls]);

  // Next line when one finishes; stop after the last.
  useEffect(() => {
    if (at === null || !status.didJustFinish) return;
    const next = at + 1;
    if (next < urlsRef.current.length) {
      player.replace(urlsRef.current[next]);
      player.play();
      setAt(next);
    } else setAt(null);
  }, [status.didJustFinish]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!urls.length) return null;
  const playing = at !== null;
  return (
    <OutlineButton
      label={playing ? 'Stop' : label}
      icon={playing ? 'stop' : 'volume-high'}
      onPress={() => {
        if (playing) {
          player.pause();
          setAt(null);
          return;
        }
        player.replace(urls[0]);
        player.play();
        setAt(0);
      }}
    />
  );
}

type MicState = 'unknown' | 'granted' | 'denied';

/** Record → stop → play yours. Says so plainly when the microphone isn't allowed. */
export function Recorder({ onRecorded }: { onRecorded?: () => void }) {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const state = useAudioRecorderState(recorder);
  const mine = useAudioPlayer(null);
  const [uri, setUri] = useState<string | null>(null);
  const [mic, setMic] = useState<MicState>('unknown');

  const start = async () => {
    let allowed = mic === 'granted';
    if (!allowed) {
      const res = await requestRecordingPermissionsAsync().catch(() => null);
      allowed = !!res?.granted;
      setMic(allowed ? 'granted' : 'denied');
    }
    if (!allowed) return;
    mine.pause();
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true }).catch(() => {});
    await recorder.prepareToRecordAsync();
    recorder.record();
  };

  const stop = async () => {
    await recorder.stop();
    preparePlayback(); // back to playback mode, so the next sound plays at full volume
    if (recorder.uri) {
      setUri(recorder.uri);
      mine.replace(recorder.uri);
      onRecorded?.();
    }
  };

  return (
    <View style={styles.stack}>
      <OutlineButton
        label={state.isRecording ? 'Stop recording' : uri ? 'Record again' : 'Record yourself'}
        icon={state.isRecording ? 'stop-circle-outline' : 'microphone'}
        onPress={() => (state.isRecording ? stop() : start())}
      />
      {uri && !state.isRecording ? (
        <OutlineButton
          label="Play yours"
          icon="account-voice"
          onPress={() => {
            mine.seekTo(0);
            mine.play();
          }}
        />
      ) : null}
      {mic === 'denied' ? (
        <AppText variant="caption">
          The microphone is off for this app. Say your answer aloud instead, then compare it with the model.
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space.md },
});
