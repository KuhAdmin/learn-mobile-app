import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { OutlineButton, PrimaryButton } from '@/components/Buttons';
import { LessonPill, PageTitle } from '@/components/lesson/LessonBlocks';
import { QuestionCard, QuizIntro } from '@/components/lesson/QuizViews';
import { OnboardingHeader } from '@/components/OnboardingHeader';
import { VocabSetCards } from '@/components/vocab/VocabCards';
import { grade, type Answer } from '@/lessons/answers';
import { randomSeed } from '@/lessons/option-order';
import { useVocab } from '@/state/vocab-context';
import { colors, fonts, sizes, space } from '@/theme/tokens';
import { quizFor } from '@/vocab/quiz';
import type { VocabSet } from '@/vocab/schema';

type Phase = { kind: 'learn' } | { kind: 'check'; index: number } | { kind: 'result' };

/** One vocabulary set: its cards, then a Quick Check, then the score (the best one is saved). */
export default function VocabSetScreen() {
  const { setId } = useLocalSearchParams<{ setId: string }>();
  const insets = useSafeAreaInsets();
  const { entries, loadSet, markOpened, recordScore } = useVocab();
  const [loaded, setLoaded] = useState<{ id: string; set: VocabSet | null } | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: 'learn' });
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [round, setRound] = useState(0);
  const seed = useMemo(() => randomSeed(), [round]); // eslint-disable-line react-hooks/exhaustive-deps
  const scrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    let live = true;
    markOpened(setId);
    loadSet(setId).then((set) => {
      if (!live) return;
      setLoaded({ id: setId, set });
      // Fetch the next set in the list too, so it opens offline later.
      const at = entries.findIndex((e) => e.id === setId);
      const next = at >= 0 ? entries[at + 1] : undefined;
      if (set && next) loadSet(next.id);
    });
    return () => {
      live = false;
    };
  }, [setId]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = loaded?.id === setId ? loaded.set : undefined;
  const questions = useMemo(() => (set ? quizFor(set) : []), [set]);
  const done = () => (router.canGoBack() ? router.back() : router.replace('/words'));
  const toTop = () => scrollRef.current?.scrollTo({ y: 0, animated: false });

  let body;
  let footer;
  if (set === undefined) {
    body = (
      <View style={styles.center}>
        <ActivityIndicator color={colors.pathTeal} />
      </View>
    );
  } else if (set === null) {
    body = (
      <View style={styles.center}>
        <MaterialCommunityIcons name="cloud-off-outline" size={36} color={colors.inkSubtle} />
        <AppText align="center">
          This set needs the internet the first time you open it. After that, it works offline.
        </AppText>
      </View>
    );
    footer = <PrimaryButton label="Back to Words" onPress={done} />;
  } else if (phase.kind === 'learn') {
    body = (
      <View style={styles.section}>
        <LessonPill label="Words" />
        <PageTitle>{set.title}</PageTitle>
        {set.subtitle ? <AppText>{set.subtitle}</AppText> : null}
        <VocabSetCards set={set} />
      </View>
    );
    footer = questions.length ? (
      <PrimaryButton
        label="Quick Check"
        leading={<MaterialCommunityIcons name="clipboard-check-outline" size={24} color={colors.selectedFill} />}
        trailingIcon="arrow-right"
        onPress={() => {
          setPhase({ kind: 'check', index: 0 });
          toTop();
        }}
      />
    ) : (
      <PrimaryButton label="Done" trailingIcon="check" onPress={done} />
    );
  } else if (phase.kind === 'check') {
    const i = phase.index;
    const question = questions[i];
    const answer = answers[i];
    body = (
      <View style={styles.section}>
        <QuizIntro pill={`Check ${i + 1}/${questions.length}`} title={set.title} meta={`Quick check · ${questions.length} ${questions.length === 1 ? 'question' : 'questions'}`} />
        <QuestionCard
          key={`${round}-${i}`}
          number={i + 1}
          question={question}
          answer={answer}
          seed={seed}
          onAnswer={(a) => {
            setAnswers((prev) => ({ ...prev, [i]: a }));
            setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 150);
            const result = grade(question, a);
            if (result !== null) AccessibilityInfo.announceForAccessibility(result ? 'Correct!' : 'Not quite.');
          }}
        />
      </View>
    );
    const last = i === questions.length - 1;
    footer = (
      <PrimaryButton
        label={last ? 'See score' : 'Continue'}
        trailingIcon="arrow-right"
        disabled={answer === undefined}
        onPress={() => {
          if (last) {
            const correct = questions.filter((q, n) => grade(q, answers[n]) === true).length;
            recordScore(set.id, correct, questions.length);
            setPhase({ kind: 'result' });
          } else setPhase({ kind: 'check', index: i + 1 });
          toTop();
        }}
      />
    );
  } else {
    const correct = questions.filter((q, n) => grade(q, answers[n]) === true).length;
    body = (
      <View style={styles.result}>
        <AppText accessibilityRole="header" style={styles.resultTitle} align="center">
          {correct === questions.length ? 'Perfect!' : 'Set complete!'}
        </AppText>
        <AppText style={styles.resultBody} align="center">
          {`You answered ${correct} of ${questions.length} correctly.`}
        </AppText>
      </View>
    );
    footer = (
      <View style={styles.footerStack}>
        <PrimaryButton label="Back to Words" trailingIcon="arrow-right" onPress={done} />
        <OutlineButton
          label="Review the set"
          icon="restart"
          onPress={() => {
            setAnswers({});
            setRound((r) => r + 1);
            setPhase({ kind: 'learn' });
            toTop();
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <OnboardingHeader />
      <ScrollView ref={scrollRef} style={styles.fill} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {body}
      </ScrollView>
      {footer ? <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, space.lg) + space.sm }]}>{footer}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  fill: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: sizes.gutter, paddingBottom: space.xl },
  section: { gap: space.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.lg },
  footer: { paddingHorizontal: sizes.gutter, paddingTop: space.md, backgroundColor: colors.bg },
  footerStack: { gap: space.lg },
  result: { alignItems: 'center', gap: space.md, paddingTop: space.xxl },
  resultTitle: { fontFamily: fonts.serifBold, fontSize: 32, lineHeight: 40, color: colors.ink },
  resultBody: { fontFamily: fonts.sansMedium, fontSize: 17, lineHeight: 24, color: colors.ink },
});
