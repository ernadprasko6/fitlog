import { Stack, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';

import WorkoutForm from '../components/WorkoutForm';
import { useTheme } from '../hooks/use-theme';
import { useWorkoutsStore } from '../store/workouts-store';
import {
  emptyWorkoutForm,
  toWorkoutData,
  type WorkoutFormValues,
} from '../utils/workout-form';

export default function NewWorkoutScreen() {
  const router = useRouter();
  const theme = useTheme();

  const addWorkout = useWorkoutsStore(
    (state) => state.addWorkout,
  );

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  async function submit(values: WorkoutFormValues) {
    await addWorkout(toWorkoutData(values));
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable
              accessibilityRole="button"
              onPress={close}
              hitSlop={8}
            >
              <Text style={{ color: theme.primary }}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <WorkoutForm
        initialValues={emptyWorkoutForm()}
        submitLabel="Save workout"
        onSubmit={submit}
      />
    </>
  );
}