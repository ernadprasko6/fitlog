import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { Spacing } from '../../../constants/theme';
import { useHeaderOptions } from '../../../hooks/use-header-options';
import { useTheme } from '../../../hooks/use-theme';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function WorkoutsLayout() {
  const theme = useTheme();
  const options = useHeaderOptions();

  return (
    <Stack screenOptions={options}>
      <Stack.Screen
        name="index"
        options={{
          title: 'My Workouts',
          headerRight: () => (
            <View
              style={{
                flexDirection: 'row',
                gap: Spacing.md,
              }}
            >
              <Link
                href="/about"
                style={{ color: theme.primary }}
              >
                About
              </Link>

              <Link
                href="/new-workout"
                style={{ color: theme.primary }}
              >
                Add
              </Link>
            </View>
          ),
        }}
      />

      <Stack.Screen
        name="workout/[id]"
        options={{ title: '' }}
      />
    </Stack>
  );
}