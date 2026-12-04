import type { Workout, WorkoutData } from '../types';
import { workouts } from './workouts';

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

let items: Workout[] = workouts.map((workout) => ({ ...workout }));
let sequence = 0;

export function getWorkouts(): Workout[] {
  return [...items];
}

export function getWorkout(id: string): Workout | undefined {
  return items.find((workout) => workout.id === id);
}

export async function fetchWorkouts(
  options: { fail?: boolean } = {},
): Promise<Workout[]> {
  await wait(800);

  if (options.fail) {
    throw new Error('Could not load workouts');
  }

  return getWorkouts();
}

export async function saveWorkout(
  data: WorkoutData,
): Promise<Workout> {
  await wait(600);

  const workout: Workout = {
    ...data,
    id: `workout-${Date.now()}-${++sequence}`,
  };

  items = [workout, ...items];

  return workout;
}

export async function updateWorkout(
  id: string,
  data: WorkoutData,
): Promise<Workout> {
  await wait(600);

  if (!getWorkout(id)) {
    throw new Error('Workout not found');
  }

  const workout: Workout = { ...data, id };

  items = items.map((item) => (item.id === id ? workout : item));

  return workout;
}

export function deleteWorkout(id: string): void {
  items = items.filter((workout) => workout.id !== id);
}