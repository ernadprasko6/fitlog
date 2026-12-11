import { Link } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import EmptyState from '../../../components/EmptyState';
import StoreStatus from '../../../components/StoreStatus';
import { FontSize, Radius, Spacing } from '../../../constants/theme';
import { useTheme } from '../../../hooks/use-theme';
import { useWorkoutsStore } from '../../../store/workouts-store';

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const workouts = useWorkoutsStore((state) => state.workouts);
  const status = useWorkoutsStore((state) => state.status);

  if (status !== 'ready') {
    return <StoreStatus />;
  }

  if (workouts.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.background,
        }}
      >
        <EmptyState
          title="No statistics yet"
          message="Add your first workout in the Workouts tab."
        />
      </View>
    );
  }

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
      value: (totalMinutes / workouts.length).toFixed(1),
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

          <Text style={[styles.title, { color: theme.primary }]}>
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
      ) : null}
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