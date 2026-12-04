import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { FontSize, Spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';

export default function AboutScreen() {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: theme.background },
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        FitLog
      </Text>

      <Text style={[styles.text, { color: theme.muted }]}>
        FitLog is a personal workout journal for recording
        training sessions, reviewing workout details and
        tracking progress.
      </Text>

      <Text style={[styles.text, { color: theme.muted }]}>
        Semester project — IT 3003 Cross-Platform Development.
      </Text>

      <Link
        href="/"
        replace
        style={{ color: theme.primary }}
      >
        Back to workouts
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
});