import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FontSize, Radius, Spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';
import type { Workout } from '../types';
import EmptyState from './EmptyState';

type Props = {
  workout?: Workout;
  onBack: () => void;
};

export default function WorkoutDetails({ workout, onBack }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  if (!workout) {
    return (
      <View
        style={[
          styles.screen,
          {
            backgroundColor: theme.background,
            paddingBottom: Spacing.md + insets.bottom,
          },
        ]}
      >
        <EmptyState
          title="Workout not found"
          message="This workout does not exist."
        />

        <Pressable
          accessibilityRole="button"
          onPress={onBack}
          style={styles.button}
        >
          <Text style={{ color: theme.primary }}>
            Back to workouts
          </Text>
        </Pressable>
      </View>
    );
  }

  const values = [
    { label: 'Category', value: workout.category },
    { label: 'Duration', value: `${workout.durationMinutes} min` },
    { label: 'Date', value: workout.date },
  ];

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.inner}>
        <Image
          source={{ uri: workout.photoUrl }}
          style={[styles.image, { backgroundColor: theme.border }]}
        />

        <Text style={[styles.title, { color: theme.text }]}>
          {workout.title}
        </Text>

        <View style={styles.values}>
          {values.map(({ label, value }) => (
            <View
              key={label}
              style={[
                styles.box,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.label, { color: theme.muted }]}>
                {label}
              </Text>

              <Text style={[styles.value, { color: theme.text }]}>
                {value}
              </Text>
            </View>
          ))}
        </View>

        <Text style={[styles.heading, { color: theme.text }]}>
          Notes
        </Text>

        <Text style={[styles.notes, { color: theme.muted }]}>
          {workout.notes?.trim() || 'No notes for this workout.'}
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={onBack}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={[styles.value, { color: theme.onPrimary }]}>
            Back to workouts
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
  },
  inner: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  heading: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  values: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  box: {
    flexGrow: 1,
    flexBasis: 120,
    padding: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.md,
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.small,
  },
  value: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  notes: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  button: {
    minHeight: 48,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});