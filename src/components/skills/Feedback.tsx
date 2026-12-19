/**
 * Feedback on an open answer ("use an adjective and an adverb"): the answer with the words that count
 * highlighted (one colour per requirement), an overall ✓/✗ verdict, and a ✓/✗ row per requirement that names the words found, so the
 * result never depends on colour alone.
 */
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { advice, type CheckResult, type Span } from '@/skills/check';
import { borderWidth, colors, fonts, radii, space } from '@/theme/tokens';

/** Highlight colours, one per requirement (a task has at most 4). */
export const REQUIREMENT_COLORS = [
  { fill: '#CDE9E1', line: '#2A9D8F' },
  { fill: '#FAD6C9', line: '#D9785F' },
  { fill: '#DCE3FA', line: '#5B6FD6' },
  { fill: '#F6E7B8', line: '#B8921C' },
] as const;

/** `text` with each span tinted and underlined in its requirement's colour. */
export function HighlightedText({ text, spans, label }: { text: string; spans: Span[]; label?: string }) {
  const parts: { text: string; req?: number }[] = [];
  let at = 0;
  for (const s of spans) {
    if (s.start > at) parts.push({ text: text.slice(at, s.start) });
    parts.push({ text: text.slice(s.start, s.end), req: s.req });
    at = s.end;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });

  return (
    <View style={styles.box}>
      {label ? <AppText variant="caption">{label}</AppText> : null}
      <AppText style={styles.text}>
        {parts.map((p, i) =>
          p.req === undefined ? (
            p.text
          ) : (
            <AppText
              key={i}
              style={[
                styles.text,
                styles.mark,
                { backgroundColor: REQUIREMENT_COLORS[p.req % 4].fill, textDecorationColor: REQUIREMENT_COLORS[p.req % 4].line },
              ]}
            >
              {p.text}
            </AppText>
          ),
        )}
      </AppText>
    </View>
  );
}

/**
 * The verdict (a big ✓ or ✗), then ✓/✗ per requirement with the words that met it, or how to add what's
 * missing (with the model answer's word as an example). Also the sentence count and the copy and length checks.
 */
export function RequirementList({ result, mode, model }: { result: CheckResult; mode: 'speak' | 'write'; model?: CheckResult }) {
  const rows = advice(result, mode, model);
  const ok = result.allMet;
  return (
    <View style={styles.list} accessibilityRole="summary">
      <View
        style={[styles.verdict, { borderColor: ok ? colors.pathTeal : colors.accentSalmon }]}
        accessible
        accessibilityLabel={ok ? 'Well done. That meets the task.' : 'Not quite yet. See what to fix below.'}
      >
        <MaterialCommunityIcons name={ok ? 'check-circle' : 'close-circle'} size={36} color={ok ? colors.pathTeal : colors.accentSalmon} />
        <View style={styles.fill}>
          <AppText variant="title">{ok ? 'Well done!' : 'Not quite yet'}</AppText>
          <AppText variant="caption">
            {ok ? 'That meets the task.' : mode === 'speak' ? 'Fix the points below, then speak again.' : 'Fix the points below, then check again.'}
          </AppText>
        </View>
      </View>
      {rows.map((r, i) => (
        <View key={i} style={styles.row} accessible accessibilityLabel={`${r.ok ? 'Done' : 'Missing'}. ${r.text}`}>
          <MaterialCommunityIcons
            name={r.ok ? 'check-circle' : 'close-circle-outline'}
            size={20}
            color={r.ok ? colors.pathTeal : colors.accentSalmon}
          />
          {r.req !== undefined ? <View style={[styles.swatch, { backgroundColor: REQUIREMENT_COLORS[r.req % 4].line }]} /> : null}
          <AppText style={styles.rowText}>{r.text}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
    padding: space.lg,
    gap: space.sm,
  },
  text: { fontFamily: fonts.sans, fontSize: 17, lineHeight: 28, color: colors.ink },
  mark: { textDecorationLine: 'underline', textDecorationStyle: 'solid' },
  list: { gap: space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  swatch: { width: 10, height: 10, borderRadius: 5 },
  rowText: { flex: 1, color: colors.ink },
  fill: { flex: 1 },
  verdict: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 2,
    borderRadius: radii.card,
    padding: space.md,
    backgroundColor: colors.surface,
  },
});
