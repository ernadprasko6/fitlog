import { Stack } from 'expo-router';

import { useHeaderOptions } from '../../../hooks/use-header-options';

export default function StatsLayout() {
  const options = useHeaderOptions();

  return (
    <Stack screenOptions={options}>
      <Stack.Screen
        name="index"
        options={{ title: 'Statistics' }}
      />
    </Stack>
  );
}