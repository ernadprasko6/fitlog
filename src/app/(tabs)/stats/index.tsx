import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FontSize, Radius, Spacing } from '../../../constants/theme';
import { getWorkouts } from '../../../data/api';
import { useTheme } from '../../../hooks/use-theme';

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [workouts, setWorkouts] = useState(getWorkouts);

  useFocusEffect(
    useCallback(() => {
      setWorkouts(getWorkouts());
    }, []),
  );

  const totalMinutes = workouts.reduce(
    (total, workout) => total + workout.durationMinutes,
    0,
  );

  const longest = [...workouts].sort(
    (a, b) => b.durationMinutes - a.durationMinutes,
  )[0];

  const rows = [
    {
      label: 'Workouts',
      value: String(workouts.length),
    },
    {
      label: 'Total minutes',
      value: String(totalMinutes),
    },
    {
      label: 'Average minutes',
      value: workouts.length
        ? (totalMinutes / workouts.length).toFixed(1)
        : '0',
    },
  ];

  return (
    <ScrollView
      style={[
        styles.screen,
        { backgroundColor: theme.background },
      ]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Your training
      </Text>

      {rows.map(({ label, value }) => (
        <View
          key={label}
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.label, { color: theme.muted }]}>
            {label}
          </Text>

          <Text
            style={[styles.title, { color: theme.primary }]}
          >
            {value}
          </Text>
        </View>
      ))}

      {longest ? (
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.label, { color: theme.muted }]}>
            Longest workout
          </Text>

          <Text style={[styles.name, { color: theme.text }]}>
            {longest.title} · {longest.durationMinutes} min
          </Text>

          <Link
            href={{
              pathname: '/workout/[id]',
              params: { id: longest.id },
            }}
            withAnchor
            style={{ color: theme.primary }}
          >
            Open workout
          </Link>
        </View>
      ) : (
        <Text style={{ color: theme.muted }}>
          Add a workout to see your statistics.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  name: {
    fontSize: FontSize.title,
    fontWeight: '600',
  },
  label: {
    fontSize: FontSize.body,
  },
  card: {
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderRadius: Radius.md,
  },
});