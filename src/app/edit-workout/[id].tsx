import {
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import EmptyState from '../../components/EmptyState';
import StoreStatus from '../../components/StoreStatus';
import WorkoutForm from '../../components/WorkoutForm';
import { useTheme } from '../../hooks/use-theme';
import {
  useWorkout,
  useWorkoutsStore,
} from '../../store/workouts-store';
import {
  toFormValues,
  toWorkoutData,
  type WorkoutFormValues,
} from '../../utils/workout-form';

export default function EditWorkoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const workout = useWorkout(id);
  const status = useWorkoutsStore((state) => state.status);
  const updateWorkout = useWorkoutsStore(
    (state) => state.updateWorkout,
  );

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  async function submit(values: WorkoutFormValues) {
    if (!workout) {
      throw new Error('Workout not found');
    }

    await updateWorkout(
      id,
      toWorkoutData(values, workout.photoUrl),
    );

    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Edit workout',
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

      {status !== 'ready' ? (
        <StoreStatus />
      ) : workout ? (
        <WorkoutForm
          key={workout.id}
          initialValues={toFormValues(workout)}
          submitLabel="Save changes"
          onSubmit={submit}
        />
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: theme.background,
          }}
        >
          <EmptyState
            title="Workout not found"
            message="This workout cannot be edited."
          />
        </View>
      )}
    </>
  );
}