import { create } from 'zustand';

import * as api from '../data/api';
import type { Workout, WorkoutData } from '../types';

type WorkoutsState = {
  workouts: Workout[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addWorkout: (data: WorkoutData) => Promise<Workout>;
  updateWorkout: (
    id: string,
    data: WorkoutData,
  ) => Promise<Workout>;
  deleteWorkout: (id: string) => void;
};

export const useWorkoutsStore = create<WorkoutsState>()(
  (set, get) => ({
    workouts: [],
    status: 'idle',

    load: async () => {
      if (
        get().status === 'loading' ||
        get().status === 'ready'
      ) {
        return;
      }

      console.log('Loading workouts once from the root layout');
      set({ status: 'loading' });

      try {
        const workouts = await api.fetchWorkouts();

        set({
          workouts,
          status: 'ready',
        });
      } catch {
        set({ status: 'error' });
      }
    },

    refresh: async () => {
      const workouts = await api.fetchWorkouts();
      set({ workouts });
    },

    addWorkout: async (data) => {
      const workout = await api.saveWorkout(data);

      set((state) => ({
        workouts: [workout, ...state.workouts],
      }));

      return workout;
    },

    updateWorkout: async (id, data) => {
      const updated = await api.updateWorkout(id, data);

      set((state) => ({
        workouts: state.workouts.map((workout) =>
          workout.id === id ? updated : workout,
        ),
      }));

      return updated;
    },

    deleteWorkout: (id) => {
      api.deleteWorkout(id);

      set((state) => ({
        workouts: state.workouts.filter(
          (workout) => workout.id !== id,
        ),
      }));
    },
  }),
);

export function useWorkout(id: string) {
  return useWorkoutsStore((state) =>
    state.workouts.find((workout) => workout.id === id),
  );
}