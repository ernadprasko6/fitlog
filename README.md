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
- List and details refresh when focused.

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