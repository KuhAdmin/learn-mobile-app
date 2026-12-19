/**
 * The open tasks of a "Use it" unit, checked against their requirements on the device (`src/skills/check.ts`):
 * - SpeakTask: the learner speaks, the phone turns it into text, and the app marks it. Where speech recognition
 *   isn't available (Expo Go, no recogniser, permission refused), the learner types what they said instead,
 *   checked the same way. The learner never marks their own answer.
 * - WriteTask: the learner writes, checks, fixes and checks again.
 * Both highlight the words that count, in the answer and in the model, one colour per requirement.
 */
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { OutlineButton } from '@/components/Buttons';
import { checkAnswer, type CheckResult } from '@/skills/check';
import type { TaskOutcome } from '@/skills/score';
import type { FreeWrite, SpeakPrompt } from '@/skills/schema';
import { speechAvailable, useSpeech } from '@/skills/speech';
import { borderWidth, colors, fonts, radii, space } from '@/theme/tokens';

import { PlayButton, Recorder } from './Audio';
import { HighlightedText, REQUIREMENT_COLORS, RequirementList } from './Feedback';

/** The model answer, highlighted the same way as the learner's. */
function ModelAnswer({ model, result, audioUrl }: { model: string; result: CheckResult; audioUrl?: string }) {
  return (
    <View style={styles.stack}>
      <HighlightedText text={model} spans={result.spans} label="Model answer" />
      {audioUrl ? <PlayButton urls={[audioUrl]} label="Play the model" /> : null}
    </View>
  );
}

function PromptCard({ text }: { text: string }) {
  return (
    <View style={styles.prompt}>
      <AppText style={styles.promptText}>{text}</AppText>
    </View>
  );
}

/** "Use: an adjective · a preposition", coloured like the highlights, before the learner answers. */
function Targets({ labels }: { labels: string[] }) {
  return (
    <View style={styles.targets}>
      {labels.map((l, i) => (
        <View key={i} style={[styles.chip, { borderColor: REQUIREMENT_COLORS[i % 4].line, backgroundColor: REQUIREMENT_COLORS[i % 4].fill }]}>
          <AppText variant="caption" style={styles.chipText}>
            {l}
          </AppText>
        </View>
      ))}
    </View>
  );
}

/* ───────────── Speaking ───────────── */

interface SpeakTaskProps {
  prompt: SpeakPrompt;
  modelAudioUrl?: string;
  /** Called whenever the outcome changes; the step can continue once there is one. */
  onOutcome: (o: TaskOutcome) => void;
}

export function SpeakTask(props: SpeakTaskProps) {
  // Decided once per task: the device either can or can't turn speech into text.
  const [auto] = useState(speechAvailable);
  const [fallback, setFallback] = useState(!auto);
  if (fallback) return <TypedSpeak {...props} />;
  return <AutoSpeak {...props} onUnavailable={() => setFallback(true)} />;
}

function AutoSpeak({ prompt, modelAudioUrl, onOutcome, onUnavailable }: SpeakTaskProps & { onUnavailable: () => void }) {
  const targets = useMemo(() => prompt.requirements.flatMap((r) => r.words ?? []), [prompt]);
  const speech = useSpeech(targets);
  const modelResult = useMemo(() => checkAnswer(prompt.model, prompt.requirements), [prompt]);

  // When listening ends, mark what was heard.
  const { status, transcript } = speech;
  const result = useMemo(
    () => (status === 'done' && transcript ? checkAnswer(transcript, prompt.requirements, { model: prompt.model }) : null),
    [status, transcript, prompt],
  );
  useEffect(() => {
    if (result) onOutcome({ auto: true, met: result.allMet });
  }, [result]); // eslint-disable-line react-hooks/exhaustive-deps
  // No permission or no recogniser after all: say it aloud and type it instead.
  useEffect(() => {
    if (status === 'denied' || status === 'unavailable') onUnavailable();
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps

  const listening = speech.status === 'listening';
  return (
    <View style={styles.stack}>
      <PromptCard text={prompt.prompt} />
      <Targets labels={prompt.requirements.map((r) => r.label)} />
      <OutlineButton
        label={listening ? 'Stop' : result ? 'Speak again' : 'Tap and speak'}
        icon={listening ? 'stop-circle-outline' : 'microphone'}
        onPress={() => (listening ? speech.stop() : speech.start())}
      />
      {listening ? (
        <AppText variant="caption">{speech.transcript ? `Hearing: ${speech.transcript}` : 'Listening… speak now.'}</AppText>
      ) : null}
      {speech.status === 'done' && !speech.transcript ? <AppText variant="caption">We didn’t catch that. Try again, a little louder.</AppText> : null}
      {speech.status === 'error' ? <AppText variant="caption">Listening stopped. Tap and speak again.</AppText> : null}
      {result && !listening ? (
        <>
          <RequirementList result={result} mode="speak" model={modelResult} />
          <HighlightedText text={speech.transcript} spans={result.spans} label="We heard" />
          {speech.uri ? <PlayButton urls={[speech.uri]} label="Play yours" /> : null}
          <ModelAnswer model={prompt.model} result={modelResult} audioUrl={modelAudioUrl} />
        </>
      ) : null}
    </View>
  );
}

/**
 * No speech to text on this phone (Expo Go, no recogniser, permission refused): the learner says it aloud,
 * then types what they said, and the app checks it exactly like a spoken answer. Counted in the score.
 */
function TypedSpeak({ prompt, modelAudioUrl, onOutcome }: SpeakTaskProps) {
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState<{ text: string; check: CheckResult } | null>(null);
  const modelResult = useMemo(() => checkAnswer(prompt.model, prompt.requirements), [prompt]);
  const changed = !!result && result.text !== draft;

  const check = () => {
    const r = checkAnswer(draft, prompt.requirements, { model: prompt.model });
    setResult({ text: draft, check: r });
    onOutcome({ auto: true, met: r.allMet });
  };

  return (
    <View style={styles.stack}>
      <PromptCard text={prompt.prompt} />
      <Targets labels={prompt.requirements.map((r) => r.label)} />
      <AppText variant="caption">Speech-to-text isn’t available on this phone. Say your answer aloud (record it if you like), then type what you said.</AppText>
      <Recorder />
      <TextInput
        value={draft}
        onChangeText={setDraft}
        multiline
        placeholder="Type what you said"
        placeholderTextColor={colors.inkSubtle}
        cursorColor={colors.ink}
        selectionColor={colors.accentTeal}
        maxFontSizeMultiplier={1.4}
        style={styles.writeBox}
        accessibilityLabel="What you said"
      />
      <OutlineButton
        label={result ? (changed ? 'Check again' : 'Checked') : 'Check my answer'}
        icon="spellcheck"
        onPress={() => (draft.trim() && (!result || changed) ? check() : undefined)}
      />
      {result ? (
        <>
          <RequirementList result={result.check} mode="speak" model={modelResult} />
          <HighlightedText text={result.text} spans={result.check.spans} label="You said" />
          <ModelAnswer model={prompt.model} result={modelResult} audioUrl={modelAudioUrl} />
        </>
      ) : null}
    </View>
  );
}

/* ───────────── Writing ───────────── */

export function WriteTask({ task, onOutcome }: { task: FreeWrite; onOutcome: (o: TaskOutcome) => void }) {
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState<{ text: string; check: CheckResult } | null>(null);
  const [showModel, setShowModel] = useState(false);
  const modelResult = useMemo(() => checkAnswer(task.model, task.requirements, { sentences: task.sentences }), [task]);
  const changed = !!result && result.text !== draft;

  const check = () => {
    const r = checkAnswer(draft, task.requirements, { sentences: task.sentences, model: task.model });
    setResult({ text: draft, check: r });
    onOutcome({ auto: true, met: r.allMet });
  };

  return (
    <View style={styles.stack}>
      <PromptCard text={task.prompt} />
      <Targets labels={task.requirements.map((r) => r.label)} />
      <TextInput
        value={draft}
        onChangeText={setDraft}
        multiline
        placeholder={task.sentences ? `Write ${task.sentences[0] === task.sentences[1] ? task.sentences[0] : `${task.sentences[0]}–${task.sentences[1]}`} sentences` : 'Write your answer'}
        placeholderTextColor={colors.inkSubtle}
        cursorColor={colors.ink}
        selectionColor={colors.accentTeal}
        maxFontSizeMultiplier={1.4}
        style={styles.writeBox}
        accessibilityLabel="Your answer"
      />
      <OutlineButton
        label={result ? (changed ? 'Check again' : 'Checked') : 'Check my answer'}
        icon="spellcheck"
        onPress={() => (draft.trim() && (!result || changed) ? check() : undefined)}
      />
      {result ? (
        <>
          <RequirementList result={result.check} mode="write" model={modelResult} />
          <HighlightedText text={result.text} spans={result.check.spans} label="Your answer" />
          {showModel ? (
            <ModelAnswer model={task.model} result={modelResult} />
          ) : (
            <OutlineButton label="Show the model answer" icon="eye-outline" onPress={() => setShowModel(true)} />
          )}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space.md },
  prompt: {
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
    padding: space.lg,
  },
  promptText: { fontFamily: fonts.sans, fontSize: 17, lineHeight: 26, color: colors.ink },
  targets: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: { borderWidth, borderRadius: radii.pill, paddingHorizontal: space.md, paddingVertical: space.xs },
  chipText: { color: colors.ink },
  writeBox: {
    minHeight: 140,
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
    padding: space.lg,
    fontFamily: fonts.sans,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
    textAlignVertical: 'top',
  },
});
