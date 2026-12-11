# FitLog

FitLog is a personal workout journal built with React Native,
Expo and TypeScript. Users can record workouts, review their
training history and view summary statistics.

## Run

```bash
npm install
npx expo start
```

Use Expo Go compatible with SDK 58.

## Features

- Light and dark themes.
- Responsive FlatList with loading, error and empty states.
- Pull-to-refresh, category filters and sorting.
- Long-press deletion with confirmation.
- Dynamic workout details and themed headers.
- About and not-found screens.
- Native Workouts and Stats tabs with separate Stacks.
- Statistics and a link to the longest workout.
- Create and edit modal screens.
- Shared controlled form with category chips and optional notes.
- Validation for titles, dates and positive durations.
- Decimal comma support.
- Keyboard focus chaining and keyboard avoidance.
- Save indicator and duplicate-submit protection.
- Global Zustand store shared by the list, details, forms and Stats.
- Data loads once in the root layout.
- Immutable create, update and delete actions update every screen.
- Screens subscribe through selectors instead of reloading on focus.

## State ownership (Lab 10)

| State | Used by | Location |
| --- | --- | --- |
| workouts | List, details, edit form, Stats | Global Zustand store |
| status | List, details, edit form, Stats | Global Zustand store |
| refreshing | Workouts list | Local useState |
| filter | Workouts list | Local useState |
| sortOrder | Workouts list | Local useState |
| values: title, date, duration, category, hasNotes, notes | WorkoutForm | Local useState |
| showErrors | WorkoutForm | Local useState |
| saving | WorkoutForm | Local useState |
| saveError | WorkoutForm | Local useState |
| savingRef | WorkoutForm duplicate-submit guard | Local useRef |
| dateRef, durationRef | WorkoutForm keyboard focus | Local useRef |
| Light/dark mode | Every screen | Device useColorScheme |
| Totals, average and longest workout | List and Stats | Derived during render |
| Validation errors | WorkoutForm | Derived during render |

The old per-screen workout copies, attempt counter and
useFocusEffect reloads have been removed.

Only the store calls the fake server in src/data/api.ts.

## Selectors

A selector returning a fresh object on every call changes its
reference each time and can cause an endless render loop.
StoreStatus wraps its object selector in useShallow.
Other screens select one value at a time.

## Loading and failures

The root layout calls load, guarded against duplicate loads.

Data screens show loading until the store is ready, including
direct detail and edit links.

A failed load shows Try again.
Refresh failures preserve the current workouts.

## Storage

Changes are stored in memory for the current session.
Restarting the application restores the original mock data.

## Main routes

| Route | Screen |
| --- | --- |
| / | Workouts |
| /workout/1 | Workout details |
| /stats | Statistics |
| /about | About FitLog |
| /new-workout | Create workout |
| /edit-workout/1 | Edit workout |

## Form plan

| Field | Input | Keyboard | Validation |
| --- | --- | --- | --- |
| Title | Text | Default | Required after trimming |
| Date | Date text | Default | Real YYYY-MM-DD date, not future |
| Duration | Number text | Decimal pad | Finite number above zero |
| Category | Choice chips | None | One category required |
| Add notes | Switch | None | Optional |
| Notes | Multiline text | Default | Maximum 2000 characters |

## Lab 5 screenshots

![Light theme](docs/home-light.jpg)
![Dark theme](docs/home-dark.jpg)

## Lab 8 screenshots

![Workouts tab](docs/workouts-tab.jpg)
![Statistics tab](docs/stats-tab.jpg)