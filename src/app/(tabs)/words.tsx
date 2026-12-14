import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText, ScreenTitle } from '@/components/AppText';
import { OutlineButton } from '@/components/Buttons';
import { Screen } from '@/components/Screen';
import { hasIcon, setIcon } from '@/components/vocab/VocabCards';
import type { IconName } from '@/data/options';
import { useVocab } from '@/state/vocab-context';
import { borderWidth, colors, fonts, radii, space } from '@/theme/tokens';
import type { VocabIndexEntry } from '@/vocab/schema';
import { groupSets } from '@/vocab/sections';

/**
 * Words tab: vocabulary sets from the CDN, grouped into sections that also come from the CDN (title, icon,
 * order), so new sets and new sections appear without an app update.
 */
export default function WordsScreen() {
  const { entries, sections, status, saved, progress, refresh, markListed } = useVocab();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );
  useEffect(() => {
    if (entries.length) markListed(entries.map((e) => e.id));
  }, [entries, markListed]);

  const known = new Set(progress.known);
  const groups = useMemo(() => groupSets({ sections, sets: entries }, hasIcon), [sections, entries]);

  return (
    <Screen>
      <ScreenTitle subtitle="Short sets of words and phrases that make your English sound natural. New sets arrive here as they’re added.">
        Words
      </ScreenTitle>

      {!entries.length ? (
        <View style={styles.empty}>
          {status === 'offline' ? (
            <>
              <MaterialCommunityIcons name="cloud-off-outline" size={36} color={colors.inkSubtle} />
              <AppText align="center">Connect to the internet to download the word sets. Once opened, a set works offline.</AppText>
              <OutlineButton label="Try again" icon="refresh" onPress={() => refresh(true)} />
            </>
          ) : (
            <>
              <ActivityIndicator color={colors.pathTeal} />
              <AppText align="center">Getting the word sets…</AppText>
            </>
          )}
        </View>
      ) : (
        <View style={styles.groups}>
          {groups.map((g) => (
            <View key={g.key} style={styles.group}>
              <View style={styles.sectionHead} accessible accessibilityRole="header" accessibilityLabel={[g.title, g.subtitle].filter(Boolean).join(', ')}>
                <View style={styles.sectionIcon}>
                  <MaterialCommunityIcons name={g.icon as IconName} size={18} color={colors.ink} />
                </View>
                <View style={styles.flex}>
                  <AppText variant="title">{g.title}</AppText>
                  {g.subtitle ? <AppText variant="caption">{g.subtitle}</AppText> : null}
                </View>
              </View>
              {g.sets.map((e) => (
                <SetCard
                  key={e.id}
                  entry={e}
                  isNew={progress.known.length > 0 && !known.has(e.id)}
                  saved={saved.has(e.id)}
                  best={progress.best[e.id]}
                />
              ))}
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}

interface SetCardProps {
  entry: VocabIndexEntry;
  isNew: boolean;
  saved: boolean;
  best?: { correct: number; total: number };
}

function SetCard({ entry, isNew, saved, best }: SetCardProps) {
  const meta = [`${entry.count} ${entry.count === 1 ? 'item' : 'items'}`, best ? `Best ${best.correct}/${best.total}` : null]
    .filter(Boolean)
    .join(' · ');
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/vocab/[setId]', params: { setId: entry.id } })}
      accessibilityRole="button"
      accessibilityLabel={[entry.title, entry.subtitle, meta, isNew ? 'New' : null, saved ? 'Saved for offline' : null].filter(Boolean).join(', ')}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.icon}>
        <MaterialCommunityIcons name={setIcon(entry)} size={24} color={colors.ink} />
      </View>
      <View style={styles.cardText}>
        <View style={styles.titleRow}>
          <AppText variant="title" style={styles.flex} numberOfLines={2}>
            {entry.title}
          </AppText>
          {isNew ? (
            <View style={styles.newPill}>
              <AppText style={styles.newText}>New</AppText>
            </View>
          ) : null}
        </View>
        {entry.subtitle ? (
          <AppText variant="caption" numberOfLines={2}>
            {entry.subtitle}
          </AppText>
        ) : null}
        <View style={styles.metaRow}>
          <AppText variant="caption" style={styles.meta}>
            {meta}
          </AppText>
          {saved ? <MaterialCommunityIcons name="cloud-check-outline" size={16} color={colors.pathTeal} /> : null}
        </View>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={22} color={colors.inkSubtle} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', gap: space.lg, paddingTop: space.xxl },
  groups: { gap: space.xl },
  group: { gap: space.md },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.mintCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.lg,
    backgroundColor: colors.surface,
    borderRadius: radii.card,
    borderWidth,
    borderColor: colors.divider,
  },
  pressed: { opacity: 0.85 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.mintCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { flex: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  flex: { flex: 1 },
  newPill: { backgroundColor: colors.accentSalmon, borderRadius: radii.pill, paddingHorizontal: space.sm, paddingVertical: 2 },
  newText: { fontFamily: fonts.sansSemiBold, fontSize: 12, lineHeight: 16, color: colors.ink },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: space.xs, marginTop: 2 },
  meta: { fontFamily: fonts.sansMedium },
});
