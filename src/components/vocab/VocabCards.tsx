import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ReactNode } from 'react';
import { StyleSheet, View, type TextStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { LessonArtImage, NoteCard, wideArtWidth } from '@/components/lesson/LessonBlocks';
import type { IconName } from '@/data/options';
import { borderWidth, colors, fonts, radii, space } from '@/theme/tokens';
import { vocabArtUrl } from '@/vocab/remote';
import type { DialogueItem, RightWordItem, SceneItem, UpgradeItem, VocabArt, VocabKind, VocabSet } from '@/vocab/schema';
import { highlightParts, plainLine } from '@/vocab/text';

const KIND_ICONS: Record<VocabKind, IconName> = {
  right_word: 'book-alphabet',
  upgrade: 'auto-fix',
  dialogue: 'forum-outline',
  scene: 'image-outline',
};

/** A set's own icon if it names a real one, else its kind's. */
export const setIcon = (entry: { icon?: string; kind: VocabKind }): IconName =>
  entry.icon && entry.icon in MaterialCommunityIcons.glyphMap ? (entry.icon as IconName) : KIND_ICONS[entry.kind];

/** A sentence with some words on a soft salmon wash (the lesson word-chip colour). */
function Highlighted({ sentence, words, style }: { sentence: string; words: string[]; style?: TextStyle }) {
  return (
    <AppText style={[styles.sentence, style]}>
      {highlightParts(sentence, words).map((p, i) =>
        p.hit ? (
          <AppText key={i} style={[styles.sentence, style, styles.hit]}>
            {p.text}
          </AppText>
        ) : (
          p.text
        ),
      )}
    </AppText>
  );
}

function Art({ art }: { art: VocabArt }) {
  return (
    <View style={styles.art}>
      <LessonArtImage art={{ source: { uri: vocabArtUrl(art.src) }, aspect: art.aspect, label: art.label }} width={wideArtWidth(art.aspect)} />
    </View>
  );
}

/**
 * The "Say it better" pattern, shared by right-word and upgrade cards: the plain line struck through under a
 * grey label, a teal arrow, then the better line in bold under a teal label, and a caption.
 */
function BeforeAfter({ fromLabel, from, toLabel, to, caption }: { fromLabel: string; from?: string; toLabel: string; to: ReactNode; caption?: ReactNode }) {
  return (
    <>
      {from ? (
        <>
          <View style={styles.upgradeRow}>
            <AppText style={styles.label}>{fromLabel}</AppText>
            <AppText style={styles.from}>{from}</AppText>
          </View>
          <MaterialCommunityIcons name="arrow-down" size={18} color={colors.pathTeal} style={styles.arrow} />
        </>
      ) : null}
      <View style={styles.upgradeRow}>
        <AppText style={[styles.label, styles.labelTo]}>{toLabel}</AppText>
        {to}
      </View>
      {caption ? <AppText variant="caption">{caption}</AppText> : null}
    </>
  );
}

function RightWordCard({ item, insteadOf }: { item: RightWordItem; insteadOf?: string }) {
  const from = plainLine(item, insteadOf);
  return (
    <View
      style={styles.card}
      accessible
      accessibilityLabel={`${from ? `Instead of: ${from}. ` : ''}Say: ${item.sentence}${item.meaning ? ` ${item.word}: ${item.meaning}.` : ''}`}
    >
      {item.art ? <Art art={item.art} /> : null}
      <BeforeAfter
        fromLabel="Instead of"
        from={from}
        toLabel="Say"
        to={<Highlighted sentence={item.sentence} words={[item.word]} style={styles.to} />}
        caption={
          item.meaning ? (
            <>
              <AppText variant="caption" style={styles.bold}>
                {item.word}
              </AppText>
              {`: ${item.meaning}`}
            </>
          ) : undefined
        }
      />
    </View>
  );
}

function UpgradeCard({ item, fromLabel, toLabel }: { item: UpgradeItem; fromLabel: string; toLabel: string }) {
  return (
    <View style={styles.card} accessible accessibilityLabel={`${item.context ?? ''} ${fromLabel}: ${item.from}. ${toLabel}: ${item.to}. ${item.why ?? ''}`}>
      {item.context ? <AppText style={styles.context}>{item.context}</AppText> : null}
      <BeforeAfter fromLabel={fromLabel} from={item.from} toLabel={toLabel} to={<AppText style={styles.to}>{item.to}</AppText>} caption={item.why} />
    </View>
  );
}

function DialogueCard({ item }: { item: DialogueItem }) {
  const first = item.lines[0]?.speaker;
  return (
    <View style={styles.card}>
      {item.title ? <AppText variant="title">{item.title}</AppText> : null}
      {item.lines.map((line, i) => {
        const left = line.speaker === first;
        return (
          <View key={i} style={[styles.bubbleRow, !left && styles.bubbleRowRight]}>
            <View style={[styles.bubble, left ? styles.bubbleLeft : styles.bubbleRight]}>
              <AppText style={styles.speaker}>{line.speaker}</AppText>
              {line.wrong ? <AppText style={styles.from}>{line.wrong}</AppText> : null}
              <AppText style={line.wrong ? styles.to : styles.line}>{line.text}</AppText>
              {line.note ? <AppText variant="caption">{line.note}</AppText> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function SceneCard({ item }: { item: SceneItem }) {
  return (
    <View style={styles.card}>
      {item.art ? <Art art={item.art} /> : null}
      <Highlighted sentence={item.sentence} words={item.words} />
    </View>
  );
}

/** Everything a set teaches, before its Quick Check: the intro note, then one card per item. */
export function VocabSetCards({ set }: { set: VocabSet }) {
  return (
    <View style={styles.list}>
      {set.intro ? <NoteCard text={set.intro} title="How it works" /> : null}
      {set.kind === 'right_word' && set.items.map((item, i) => <RightWordCard key={i} item={item} insteadOf={set.insteadOf} />)}
      {set.kind === 'upgrade' &&
        set.items.map((item, i) => (
          <UpgradeCard key={i} item={item} fromLabel={set.fromLabel ?? 'Instead of'} toLabel={set.toLabel ?? 'Say'} />
        ))}
      {set.kind === 'dialogue' && set.items.map((item, i) => <DialogueCard key={i} item={item} />)}
      {set.kind === 'scene' && set.items.map((item, i) => <SceneCard key={i} item={item} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.md },
  card: {
    gap: space.sm,
    padding: space.lg,
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
  },
  art: { alignItems: 'center' },
  sentence: { fontFamily: fonts.sansMedium, fontSize: 18, lineHeight: 28, color: colors.ink },
  hit: { fontFamily: fonts.sansSemiBold, backgroundColor: colors.peachFill },
  bold: { fontFamily: fonts.sansSemiBold, color: colors.ink },
  context: { fontFamily: fonts.sansMedium, fontSize: 15, lineHeight: 22, color: colors.inkMuted, fontStyle: 'italic' },
  upgradeRow: { gap: 2 },
  label: { fontFamily: fonts.sansSemiBold, fontSize: 12, lineHeight: 16, color: colors.inkSubtle, textTransform: 'uppercase', letterSpacing: 0.5 },
  labelTo: { color: colors.pathTeal },
  from: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 24, color: colors.inkMuted, textDecorationLine: 'line-through' },
  to: { fontFamily: fonts.sansSemiBold, fontSize: 18, lineHeight: 26, color: colors.ink },
  arrow: { marginVertical: -2 },
  bubbleRow: { flexDirection: 'row' },
  bubbleRowRight: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '85%', gap: 2, paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radii.card },
  bubbleLeft: { backgroundColor: colors.bg, borderTopLeftRadius: 4 },
  bubbleRight: { backgroundColor: colors.mintCard, borderTopRightRadius: 4 },
  speaker: { fontFamily: fonts.sansSemiBold, fontSize: 12, lineHeight: 16, color: colors.inkSubtle },
  line: { fontFamily: fonts.sansMedium, fontSize: 16, lineHeight: 24, color: colors.ink },
});
