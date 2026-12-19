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
import { PlayButton, preparePlayback } from '@/components/skills/Audio';
import { SpeakTask, WriteTask } from '@/components/skills/OpenTasks';
import { ReadAloud } from '@/components/skills/ReadAloud';
import type { IconName } from '@/data/options';
import { grade, type Answer } from '@/lessons/answers';
import { randomSeed } from '@/lessons/option-order';
import { READ_ALOUD, SKILLS, stepSkill, unitSteps, type SkillName } from '@/skills/flow';
import { skillsAudioUrl } from '@/skills/remote';
import { unitScore, type TaskOutcome } from '@/skills/score';
import type { SkillsUnit } from '@/skills/schema';
import { useSkills } from '@/state/skills-context';
import { borderWidth, colors, fonts, radii, sizes, space } from '@/theme/tokens';

const skillLabel = (s: SkillName) => SKILLS.find((x) => x.skill === s)?.label ?? s;

/**
 * "Use it": the four-skills unit that follows a grammar lesson, in the lesson's own context.
 * Read → listen → speak → write. Open tasks are checked on the device against their requirements
 * (`src/skills/check.ts`), with the words that count highlighted. The best score is saved; recordings are not.
 */
export default function UseItScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const insets = useSafeAreaInsets();
  const { loadUnit, recordFinish } = useSkills();
  const [loaded, setLoaded] = useState<{ id: string; unit: SkillsUnit | null } | null>(null);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [round, setRound] = useState(0);
  const seed = useMemo(() => randomSeed(), [round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [showTranscript, setShowTranscript] = useState(false);
  const [spoken, setSpoken] = useState<Record<number, TaskOutcome>>({});
  const [written, setWritten] = useState<TaskOutcome | null>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    let live = true;
    preparePlayback();
    loadUnit(topicId).then((unit) => live && setLoaded({ id: topicId, unit }));
    return () => {
      live = false;
    };
  }, [topicId]); // eslint-disable-line react-hooks/exhaustive-deps

  const unit = loaded?.id === topicId ? loaded.unit : undefined;
  const steps = useMemo(() => (unit ? unitSteps(unit) : []), [unit]);
  const done = () => (router.canGoBack() ? router.back() : router.replace('/learn'));
  const toTop = () => scrollRef.current?.scrollTo({ y: 0, animated: false });
  const go = (n: number) => {
    setAt(n);
    toTop();
  };

  if (unit === undefined || unit === null) {
    return (
      <Shell insets={insets} scrollRef={scrollRef} footer={unit === null ? <PrimaryButton label="Back" onPress={done} /> : null}>
        <View style={styles.center}>
          {unit === undefined ? (
            <ActivityIndicator color={colors.pathTeal} />
          ) : (
            <>
              <MaterialCommunityIcons name="cloud-off-outline" size={36} color={colors.inkSubtle} />
              <AppText align="center">“Use it” needs the internet the first time you open it. After that, the text works offline.</AppText>
            </>
          )}
        </View>
      </Shell>
    );
  }

  const step = steps[at];
  const skill = stepSkill(step);
  const next = () => go(at + 1);
  let body;
  let footer;

  switch (step.kind) {
    case 'intro':
      body = (
        <View style={styles.section}>
          <LessonPill label="Use it" />
          <PageTitle>{unit.title}</PageTitle>
          <AppText>{unit.scene}</AppText>
          <View style={styles.skillList}>
            {SKILLS.map((s) => (
              <View key={s.skill} style={styles.skillRow}>
                <MaterialCommunityIcons name={s.icon as IconName} size={22} color={colors.pathTeal} />
                <AppText variant="label">{s.label}</AppText>
              </View>
            ))}
          </View>
          <AppText variant="caption">About 10 minutes. You can listen with the phone on silent.</AppText>
        </View>
      );
      footer = <PrimaryButton label="Start" trailingIcon="arrow-right" onPress={next} />;
      break;

    case 'text':
      if (step.skill === 'read') {
        body = (
          <View style={styles.section}>
            <SkillHeader skill="read" />
            <PageTitle>{unit.read.title}</PageTitle>
            <View style={styles.passage}>
              {unit.read.text.split(/\n\s*\n/).map((p, i) => (
                <AppText key={i} style={styles.passageText}>
                  {p.trim()}
                </AppText>
              ))}
            </View>
          </View>
        );
        footer = <PrimaryButton label="Questions" trailingIcon="arrow-right" onPress={next} />;
      } else {
        const urls = unit.listen.lines.flatMap((l) => (l.audio ? [skillsAudioUrl(l.audio)] : []));
        const playable = urls.length === unit.listen.lines.length;
        const transcript = showTranscript || !playable;
        body = (
          <View style={styles.section}>
            <SkillHeader skill="listen" />
            <PageTitle>{unit.listen.title}</PageTitle>
            <AppText>{playable ? 'Listen to the conversation. You can play it as often as you like.' : 'Read the conversation.'}</AppText>
            {playable ? <PlayButton urls={urls} label="Play the conversation" /> : null}
            {transcript ? (
              <View style={styles.passage}>
                {unit.listen.lines.map((l, i) => (
                  <AppText key={i} style={styles.passageText}>
                    <AppText style={styles.speaker}>{`${l.speaker}: `}</AppText>
                    {l.text}
                  </AppText>
                ))}
              </View>
            ) : (
              <OutlineButton label="Can’t listen now? Show the words" icon="text" onPress={() => setShowTranscript(true)} />
            )}
          </View>
        );
        footer = <PrimaryButton label="Questions" trailingIcon="arrow-right" onPress={next} />;
      }
      break;

    case 'question': {
      const q = step.question;
      const answer = answers[q.id];
      const urls = step.skill === 'listen' ? unit.listen.lines.flatMap((l) => (l.audio ? [skillsAudioUrl(l.audio)] : [])) : [];
      body = (
        <View style={styles.section}>
          <QuizIntro pill={`${skillLabel(step.skill)} ${step.number}/${step.of}`} title={unit.title} />
          {step.skill === 'listen' && urls.length === unit.listen.lines.length ? <PlayButton urls={urls} label="Play again" /> : null}
          <QuestionCard
            key={`${round}-${q.id}`}
            number={step.number}
            question={q}
            answer={answer}
            seed={seed}
            onAnswer={(a) => {
              setAnswers((prev) => ({ ...prev, [q.id]: a }));
              setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 150);
              const result = grade(q, a);
              if (result !== null) AccessibilityInfo.announceForAccessibility(result ? 'Correct!' : 'Not quite.');
            }}
          />
        </View>
      );
      footer = <PrimaryButton label="Continue" trailingIcon="arrow-right" disabled={answer === undefined} onPress={next} />;
      break;
    }

    case 'readAloud': {
      body = (
        <View style={styles.section}>
          <QuizIntro pill={`Speak 1/${step.of}`} title={unit.title} meta="Read aloud" />
          <ReadAloud
            key={round}
            title={unit.read.title}
            text={unit.read.text}
            onOutcome={(o) => setSpoken((prev) => ({ ...prev, [READ_ALOUD]: o }))}
          />
        </View>
      );
      footer = <PrimaryButton label="Continue" trailingIcon="arrow-right" disabled={!spoken[READ_ALOUD]} onPress={next} />;
      break;
    }

    case 'speak': {
      const p = unit.speak.prompts[step.index];
      const i = step.index;
      body = (
        <View style={styles.section}>
          <QuizIntro pill={`Speak ${step.number}/${step.of}`} title={unit.title} />
          <SpeakTask
            key={`${round}-${i}`}
            prompt={p}
            modelAudioUrl={p.audio ? skillsAudioUrl(p.audio) : undefined}
            onOutcome={(o) => setSpoken((prev) => ({ ...prev, [i]: o }))}
          />
        </View>
      );
      footer = <PrimaryButton label="Continue" trailingIcon="arrow-right" disabled={!spoken[i]} onPress={next} />;
      break;
    }

    case 'freeWrite': {
      body = (
        <View style={styles.section}>
          <QuizIntro pill="Write" title={unit.title} meta="Your own sentences" />
          <WriteTask key={round} task={unit.write.task} onOutcome={setWritten} />
        </View>
      );
      footer = (
        <PrimaryButton
          label="See results"
          trailingIcon="arrow-right"
          disabled={!written}
          onPress={() => {
            const s = unitScore(unit, answers, spoken, written);
            recordFinish(unit.id, s.correct, s.total);
            next();
          }}
        />
      );
      break;
    }

    case 'result': {
      const s = unitScore(unit, answers, spoken, written);
      const unchecked = Object.values(spoken).some((o) => !o.auto);
      body = (
        <View style={styles.result}>
          <AppText accessibilityRole="header" style={styles.resultTitle} align="center">
            {s.correct === s.total ? 'Perfect!' : 'Well done!'}
          </AppText>
          <AppText style={styles.resultBody} align="center">
            {`You read, listened, spoke and wrote: ${s.correct} of ${s.total} correct.`}
          </AppText>
          <View style={styles.scoreList}>
            {s.skills.map((k) => {
              const meta = SKILLS.find((x) => x.skill === k.skill)!;
              return (
                <View key={k.skill} style={styles.scoreRow} accessible accessibilityLabel={`${meta.label}: ${k.total ? `${k.correct} of ${k.total}` : 'not checked'}`}>
                  <MaterialCommunityIcons name={meta.icon as IconName} size={22} color={colors.pathTeal} />
                  <AppText variant="label" style={styles.fill}>
                    {meta.label}
                  </AppText>
                  <AppText variant="label">{k.total ? `${k.correct}/${k.total}` : 'not checked'}</AppText>
                </View>
              );
            })}
          </View>
          {unchecked ? (
            <AppText variant="caption" align="center">
              Speaking without speech-to-text on this phone isn’t counted in the score.
            </AppText>
          ) : null}
        </View>
      );
      footer = (
        <View style={styles.footerStack}>
          <PrimaryButton label="Back to path" trailingIcon="arrow-right" onPress={done} />
          <OutlineButton
            label="Do it again"
            icon="restart"
            onPress={() => {
              setAnswers({});
              setSpoken({});
              setWritten(null);
              setShowTranscript(false);
              setRound((r) => r + 1);
              go(0);
            }}
          />
        </View>
      );
      break;
    }
  }

  return (
    <Shell insets={insets} scrollRef={scrollRef} footer={footer} progress={skill}>
      {body}
    </Shell>
  );
}

function SkillHeader({ skill }: { skill: SkillName }) {
  return <LessonPill label={skillLabel(skill)} />;
}

/** Header, a row of the four skills (the current one highlighted), the scrolling body and the footer. */
function Shell({
  insets,
  scrollRef,
  footer,
  progress,
  children,
}: {
  insets: { top: number; bottom: number };
  scrollRef: React.RefObject<ScrollViewInstance | null>;
  footer: React.ReactNode;
  progress?: SkillName | null;
  children: React.ReactNode;
}) {
  const current = progress ? SKILLS.findIndex((s) => s.skill === progress) : -1;
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <OnboardingHeader />
      {current >= 0 ? (
        <View style={styles.track} accessibilityLabel={`Step ${current + 1} of 4: ${SKILLS[current].label}`}>
          {SKILLS.map((s, i) => (
            <View key={s.skill} style={[styles.trackItem, i <= current && styles.trackDone]}>
              <MaterialCommunityIcons name={s.icon as IconName} size={16} color={i <= current ? colors.onInk : colors.inkSubtle} />
            </View>
          ))}
        </View>
      ) : null}
      <ScrollView ref={scrollRef} style={styles.fill} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {children}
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
  skillList: { gap: space.md, paddingVertical: space.sm },
  skillRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  passage: {
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
    padding: space.lg,
    gap: space.md,
  },
  passageText: { fontFamily: fonts.sans, fontSize: 17, lineHeight: 26, color: colors.ink },
  speaker: { fontFamily: fonts.sansSemiBold, fontSize: 17, lineHeight: 26, color: colors.ink },
  scoreList: { alignSelf: 'stretch', gap: space.md, marginTop: space.lg },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  track: { flexDirection: 'row', gap: space.sm, paddingHorizontal: sizes.gutter, paddingBottom: space.md },
  trackItem: {
    flex: 1,
    height: 28,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackDone: { backgroundColor: colors.pathTeal, borderColor: colors.pathTeal },
  result: { alignItems: 'center', gap: space.md, paddingTop: space.xxl },
  resultTitle: { fontFamily: fonts.serifBold, fontSize: 32, lineHeight: 40, color: colors.ink },
  resultBody: { fontFamily: fonts.sansMedium, fontSize: 17, lineHeight: 24, color: colors.ink },
});
