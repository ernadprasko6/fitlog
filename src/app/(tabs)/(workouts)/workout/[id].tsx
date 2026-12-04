import {
    Link,
    Stack,
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from 'expo-router';
import { useCallback, useState } from 'react';

import WorkoutDetails from '../../../../components/WorkoutDetails';
import { getWorkout } from '../../../../data/api';
import { useTheme } from '../../../../hooks/use-theme';

export default function WorkoutDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const [workout, setWorkout] = useState(() => getWorkout(id));

  useFocusEffect(
    useCallback(() => {
      setWorkout(getWorkout(id));
    }, [id]),
  );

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