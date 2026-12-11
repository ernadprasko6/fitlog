/*
Navigator tree:
Root Stack
  (tabs): NativeTabs
    (workouts): Stack
      index
      workout/[id]
    stats: Stack
      index
  about
  new-workout: modal
  edit-workout/[id]: modal
  +not-found
*/

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { useHeaderOptions } from '../hooks/use-header-options';
import { useWorkoutsStore } from '../store/workouts-store';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const options = useHeaderOptions();
  const load = useWorkoutsStore((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />

      <Stack screenOptions={options}>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="about"
          options={{ title: 'About FitLog' }}
        />

        <Stack.Screen
          name="new-workout"
          options={{
            presentation: 'modal',
            title: 'New workout',
          }}
        />

        <Stack.Screen
          name="edit-workout/[id]"
          options={{
            presentation: 'modal',
            title: 'Edit workout',
          }}
        />

        <Stack.Screen
          name="+not-found"
          options={{ title: 'Not found' }}
        />
      </Stack>
    </>
  );
}