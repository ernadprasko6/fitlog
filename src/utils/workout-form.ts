import type { Workout, WorkoutData } from '../types';

export type WorkoutFormValues = {
  title: string;
  date: string;
  duration: string;
  category: Workout['category'] | null;
  hasNotes: boolean;
  notes: string;
};

export type WorkoutFormErrors = Partial<
  Record<keyof WorkoutFormValues, string>
>;

export const categories: Workout['category'][] = [
  'Push',
  'Pull',
  'Legs',
  'Other',
];

export function today(): string {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

export function emptyWorkoutForm(): WorkoutFormValues {
  return {
    title: '',
    date: today(),
    duration: '',
    category: null,
    hasNotes: false,
    notes: '',
  };
}

export function parseDuration(text: string): number {
  return Number(text.trim().replace(',', '.'));
}

function isRealDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;

  const [year, month, day] = text.split('-').map(Number);
  const date = new Date(`${text}T12:00:00`);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function validateWorkout(
  values: WorkoutFormValues,
  todayDate = today(),
): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {};
  const duration = parseDuration(values.duration);

  if (!values.title.trim()) {
    errors.title = 'Enter a workout title.';
  }

  if (!isRealDate(values.date)) {
    errors.date = 'Enter a real date in YYYY-MM-DD format.';
  } else if (values.date > todayDate) {
    errors.date = 'The date cannot be in the future.';
  }

  if (!Number.isFinite(duration) || duration <= 0) {
    errors.duration = 'Enter a number above 0.';
  }

  if (!values.category) {
    errors.category = 'Choose a category.';
  }

  return errors;
}

export function toFormValues(
  workout: Workout,
): WorkoutFormValues {
  return {
    title: workout.title,
    date: workout.date,
    duration: String(workout.durationMinutes),
    category: workout.category,
    hasNotes: Boolean(workout.notes?.trim()),
    notes: workout.notes ?? '',
  };
}

export function toWorkoutData(
  values: WorkoutFormValues,
  photoUrl = 'https://picsum.photos/seed/fitlog-workout/600/300',
): WorkoutData {
  if (!values.category) {
    throw new Error('Choose a category.');
  }

  return {
    title: values.title.trim(),
    date: values.date,
    durationMinutes: parseDuration(values.duration),
    category: values.category,
    notes: values.hasNotes ? values.notes.trim() : '',
    photoUrl,
  };
}