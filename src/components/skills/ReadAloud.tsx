/**
 * "Read aloud", the first Speak step of a "Use it" unit: the learner reads the unit's Read passage aloud and each
 * word lights up as it's heard (`src/skills/reading.ts`). Words skipped or not understood are passed over, so the
 * highlight never stalls. After a 3-second pause the reading ends and the learner gets a verdict and the words
 * to practise: each with the right pronunciation (the phone's own voice, expo-speech) and, where the recogniser
 * gives word timings, the learner's own.
 *
 * Without speech to text (Expo Go, no recogniser, permission refused) the step says so and isn't scored. On an
 * Android phone without Google's on-device English model it offers the one-time download (`ModelTip`).
 */
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useAudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { OutlineButton } from '@/components/Buttons';
import {
  alignReading,
  heardWords,
  practiceWords,
  readingCursor,
  readingScore,
  readingWords,
  type WordResult,
} from '@/skills/reading';
import type { TaskOutcome } from '@/skills/score';
import { downloadEnglishModel, speechAvailable, useSpeech, useSpeechEngine, type WordTiming } from '@/skills/speech';
import { borderWidth, colors, fonts, radii, space } from '@/theme/tokens';

import { preparePlayback } from './Audio';

function say(text: string, rate = 0.8) {
  Speech.stop();
  Speech.speak(text, { language: 'en-US', rate });
}

interface ReadAloudProps {
  title: string;
  text: string;
  /** `auto: false` when the phone can't turn speech into text: the step may continue but isn't scored. */
  onOutcome: (o: TaskOutcome) => void;
}

export function ReadAloud(props: ReadAloudProps) {
  const [available] = useState(speechAvailable);
  const [unavailable, setUnavailable] = useState(!available);
  const { onOutcome } = props;
  useEffect(() => {
    if (unavailable) onOutcome({ auto: false, met: false });
  }, [unavailable]); // eslint-disable-line react-hooks/exhaustive-deps

  if (unavailable)
    return (
      <View style={styles.stack}>
        <Passage title={props.title} text={props.text} />
        <AppText variant="caption">
          Reading aloud needs speech-to-text, which isn’t available on this phone. You can read the passage aloud for
          practice, then continue.
        </AppText>
      </View>
    );
  return <Reader {...props} onUnavailable={() => setUnavailable(true)} />;
}

function Reader({ title, text, onOutcome, onUnavailable }: ReadAloudProps & { onUnavailable: () => void }) {
  const words = useMemo(() => readingWords(text), [text]);
  const hints = useMemo(() => [...new Set(words.map((w) => w.text.toLowerCase()))], [words]);
  const speech = useSpeech(hints, { continuous: true });
  const { status, transcript } = speech;
  const listening = status === 'listening';
  const done = status === 'done';
  const heard = useMemo(() => heardWords(transcript), [transcript]);
  const results = useMemo(() => alignReading(words, heard, { final: done }), [words, heard, done]);
  const score = done && heard.length ? readingScore(results) : null;

  useEffect(() => {
    if (score) onOutcome({ auto: true, met: score.met });
  }, [done, transcript]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (status === 'denied' || status === 'unavailable') onUnavailable();
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => void Speech.stop(), []);

  return (
    <View style={styles.stack}>
      <Passage
        title={title}
        text={text}
        marks={status === 'idle' ? undefined : { results, cursor: listening ? readingCursor(results) : -1, final: done }}
      />
      <OutlineButton
        label={listening ? 'Stop' : done ? 'Read again' : 'Tap and read aloud'}
        icon={listening ? 'stop-circle-outline' : 'microphone'}
        onPress={() => {
          if (listening) return speech.stop();
          Speech.stop();
          speech.start();
        }}
      />
      {listening ? (
        <AppText variant="caption">
          {heard.length ? 'Keep reading. Stop for 3 seconds when you’ve finished.' : 'Listening… start reading.'}
        </AppText>
      ) : null}
      {status === 'error' ? <AppText variant="caption">Listening stopped. Tap and read again.</AppText> : null}
      {done && !heard.length ? <AppText variant="caption">We didn’t hear anything. Tap and read again, a little louder.</AppText> : null}
      {score ? (
        <ReadingFeedback words={words} results={results} heardCount={heard.length} score={score} uri={speech.uri} segments={speech.segments} />
      ) : null}
      {!listening ? (
        <OutlineButton label="Hear the passage" icon="volume-high" onPress={() => say(text, 0.9)} />
      ) : null}
      {!listening ? <ModelTip /> : null}
    </View>
  );
}

/**
 * Android without Google's on-device English model: reading aloud still works with the phone's default engine,
 * but the on-device one follows a long reading far more reliably, so offer the one-time download.
 */
function ModelTip() {
  const engine = useSpeechEngine();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!engine?.canDownload) return null;
  return (
    <View style={styles.tip}>
      <AppText variant="caption">
        {message ?? 'If the reading stops early or misses words, download the English speech model for this phone (one time).'}
      </AppText>
      {message ? null : (
        <OutlineButton
          label={busy ? 'Starting the download…' : 'Download English speech model'}
          icon="download"
          onPress={async () => {
            if (busy) return;
            setBusy(true);
            setMessage(await downloadEnglishModel());
            setBusy(false);
          }}
        />
      )}
    </View>
  );
}

/* ───────────── The passage, highlighted ───────────── */

interface Marks {
  results: WordResult[];
  /** Index of the word to read next, or -1 for none. */
  cursor: number;
  /** After the reading: also show what was missed or misread. */
  final: boolean;
}

function Passage({ title, text, marks }: { title: string; text: string; marks?: Marks }) {
  const words = useMemo(() => readingWords(text), [text]);
  const parts: React.ReactNode[] = [];
  let at = 0;
  words.forEach((w, i) => {
    if (w.start > at) parts.push(text.slice(at, w.start));
    const r = marks?.results[i]?.status;
    const style = !marks
      ? null
      : r === 'read'
        ? styles.read
        : marks.final && r === 'wrong'
          ? styles.wrong
          : marks.final && r === 'missed'
            ? styles.missed
            : i === marks.cursor
              ? styles.cursor
              : null;
    parts.push(
      style ? (
        <AppText key={i} style={[styles.passageText, style]}>
          {w.text}
        </AppText>
      ) : (
        w.text
      ),
    );
    at = w.end;
  });
  if (at < text.length) parts.push(text.slice(at));

  return (
    <View style={styles.box}>
      <AppText variant="title">{title}</AppText>
      <AppText style={styles.passageText}>{parts}</AppText>
    </View>
  );
}

/* ───────────── After the reading ───────────── */

interface FeedbackProps {
  words: ReturnType<typeof readingWords>;
  results: WordResult[];
  heardCount: number;
  score: { read: number; total: number; met: boolean };
  uri: string | null;
  segments: WordTiming[];
}

function ReadingFeedback({ words, results, heardCount, score, uri, segments }: FeedbackProps) {
  const practise = practiceWords(words, results);
  const player = useAudioPlayer(null);
  const loaded = useRef<string | null>(null);
  const stopAt = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (stopAt.current && clearTimeout(stopAt.current)), []);
  // Word timings line up with the heard words only when the recogniser gave one per word.
  const timed = !!uri && segments.length === heardCount;

  const play = (from = 0, to?: number) => {
    if (!uri) return;
    Speech.stop();
    preparePlayback();
    if (loaded.current !== uri) {
      player.replace(uri);
      loaded.current = uri;
    }
    if (stopAt.current) clearTimeout(stopAt.current);
    player.seekTo(Math.max(0, from - 120) / 1000);
    player.play();
    if (to !== undefined) stopAt.current = setTimeout(() => player.pause(), to - from + 240);
  };

  const ok = score.met;
  return (
    <View style={styles.stack}>
      <View
        style={[styles.verdict, { borderColor: ok ? colors.pathTeal : colors.accentSalmon }]}
        accessible
        accessibilityLabel={`${ok ? 'Well done.' : 'Not quite yet.'} You read ${score.read} of ${score.total} words.`}
      >
        <MaterialCommunityIcons name={ok ? 'check-circle' : 'close-circle'} size={36} color={ok ? colors.pathTeal : colors.accentSalmon} />
        <View style={styles.fill}>
          <AppText variant="title">{ok ? 'Well done!' : 'Not quite yet'}</AppText>
          <AppText variant="caption">
            You read {score.read} of {score.total} words{ok ? '.' : '. Practise the words below, then read again.'}
          </AppText>
        </View>
      </View>

      {practise.length ? (
        <View style={styles.list}>
          <AppText variant="title">Words to practise</AppText>
          {practise.map((p, i) => {
            const t = timed && p.heardIndex !== undefined ? segments[p.heardIndex] : undefined;
            return (
              <View key={i} style={styles.wordRow}>
                <View style={styles.fill}>
                  <AppText style={styles.word}>{p.word}</AppText>
                  <AppText variant="caption">{p.heard ? `We heard “${p.heard}”` : 'Not heard'}</AppText>
                </View>
                <SmallButton icon="volume-high" label="Correct" onPress={() => say(p.word)} />
                {t ? <SmallButton icon="account-voice" label="Yours" onPress={() => play(t.startMs, t.endMs)} /> : null}
              </View>
            );
          })}
        </View>
      ) : (
        <AppText variant="caption">Every word was clear. Great reading!</AppText>
      )}
      {uri ? <OutlineButton label="Play your reading" icon="account-voice" onPress={() => play()} /> : null}
    </View>
  );
}

function SmallButton({ icon, label, onPress }: { icon: 'volume-high' | 'account-voice'; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.small} hitSlop={6}>
      <MaterialCommunityIcons name={icon} size={20} color={colors.pathTeal} />
      <AppText variant="caption" style={styles.smallText}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space.md },
  tip: { gap: space.sm, paddingTop: space.sm, borderTopWidth: borderWidth, borderTopColor: colors.divider },
  fill: { flex: 1 },
  box: {
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
    padding: space.lg,
    gap: space.sm,
  },
  passageText: { fontFamily: fonts.sans, fontSize: 18, lineHeight: 30, color: colors.ink },
  read: { backgroundColor: '#CDE9E1' },
  cursor: { textDecorationLine: 'underline', textDecorationColor: colors.pathTeal },
  wrong: { textDecorationLine: 'underline', textDecorationColor: colors.accentSalmon, backgroundColor: '#FAD6C9' },
  missed: { color: colors.inkSubtle, textDecorationLine: 'line-through' },
  verdict: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 2,
    borderRadius: radii.card,
    padding: space.md,
    backgroundColor: colors.surface,
  },
  list: { gap: space.sm },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.xs,
    borderBottomWidth: borderWidth,
    borderBottomColor: colors.divider,
    minHeight: 48,
  },
  word: { fontFamily: fonts.sans, fontSize: 17, color: colors.ink },
  small: { alignItems: 'center', minWidth: 52, minHeight: 44, justifyContent: 'center' },
  smallText: { color: colors.pathTeal },
});
