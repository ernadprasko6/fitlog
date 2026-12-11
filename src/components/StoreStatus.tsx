import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useShallow } from 'zustand/react/shallow';

import { FontSize, Radius, Spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';
import { useWorkoutsStore } from '../store/workouts-store';

export default function StoreStatus() {
  const theme = useTheme();

  const { status, load } = useWorkoutsStore(
    useShallow((state) => ({
      status: state.status,
      load: state.load,
    })),
  );

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: theme.background },
      ]}
    >
      {status === 'error' ? (
        <>
          <Text style={[styles.title, { color: theme.text }]}>
            Could not load workouts
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={[
              styles.button,
              { backgroundColor: theme.primary },
            ]}
          >
            <Text style={{ color: theme.onPrimary }}>
              Try again
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <ActivityIndicator
            size="large"
            color={theme.primary}
          />

          <Text style={{ color: theme.muted }}>
            Loading workouts…
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '700',
    textAlign: 'center',
  },
  button: {
    minHeight: 48,
    padding: Spacing.md,
    borderRadius: Radius.md,
    justifyContent: 'center',
  },
});