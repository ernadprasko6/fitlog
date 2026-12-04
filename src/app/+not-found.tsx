import { Link } from 'expo-router';
import { View } from 'react-native';

import EmptyState from '../components/EmptyState';
import { Spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        padding: Spacing.lg,
      }}
    >
      <EmptyState
        title="Page not found"
        message="This address does not match a FitLog screen."
      />

      <Link
        href="/"
        replace
        style={{
          color: theme.primary,
          textAlign: 'center',
          padding: Spacing.md,
        }}
      >
        Back to workouts
      </Link>
    </View>
  );
}