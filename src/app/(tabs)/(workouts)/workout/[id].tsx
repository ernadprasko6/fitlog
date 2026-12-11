import {
  Link,
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import StoreStatus from '../../../../components/StoreStatus';
import WorkoutDetails from '../../../../components/WorkoutDetails';
import { useTheme } from '../../../../hooks/use-theme';
import {
  useWorkout,
  useWorkoutsStore,
} from '../../../../store/workouts-store';

export default function WorkoutDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const workout = useWorkout(id);
  const status = useWorkoutsStore((state) => state.status);

  if (status !== 'ready') {
    return <StoreStatus />;
  }

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: workout?.title ?? 'Workout not found',
          headerRight: () =>
            workout ? (
              <Link
                href={{
                  pathname: '/edit-workout/[id]',
                  params: { id: workout.id },
                }}
                style={{ color: theme.primary }}
              >
                Edit
              </Link>
            ) : null,
        }}
      />

      <WorkoutDetails
        workout={workout}
        onBack={close}
      />
    </>
  );
}