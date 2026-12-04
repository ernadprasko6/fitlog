import { useHeaderHeight } from 'expo-router/react-navigation';
import { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
    type TextInputInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FontSize, Radius, Spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';
import {
    categories,
    validateWorkout,
    type WorkoutFormValues,
} from '../utils/workout-form';
import FilterChip from './FilterChip';
import FormField from './FormField';

type Props = {
  initialValues: WorkoutFormValues;
  submitLabel: string;
  onSubmit: (values: WorkoutFormValues) => Promise<void>;
};

export default function WorkoutForm({
  initialValues,
  submitLabel,
  onSubmit,
}: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState(initialValues);
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const savingRef = useRef(false);
  const dateRef = useRef<TextInputInstance>(null);
  const durationRef = useRef<TextInputInstance>(null);

  const errors = validateWorkout(values);
  const visibleErrors = showErrors ? errors : {};

  function set<K extends keyof WorkoutFormValues>(
    key: K,
    value: WorkoutFormValues[K],
  ) {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  async function submit() {
    setShowErrors(true);

    if (Object.keys(errors).length > 0 || savingRef.current) {
      return;
    }

    savingRef.current = true;
    setSaving(true);
    setSaveError(null);

    try {
      await onSubmit(values);
      Keyboard.dismiss();
    } catch {
      setSaveError('Could not save the workout. Try again.');
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={[
        styles.screen,
        { backgroundColor: theme.background },
      ]}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <View style={styles.inner}>
          <FormField
            label="Workout title"
            value={values.title}
            onChangeText={(text) => set('title', text)}
            error={visibleErrors.title}
            placeholder="e.g. Push Day"
            autoCapitalize="sentences"
            maxLength={100}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => dateRef.current?.focus()}
          />

          <FormField
            ref={dateRef}
            label="Date"
            value={values.date}
            onChangeText={(text) => set('date', text)}
            error={visibleErrors.date}
            placeholder="YYYY-MM-DD"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={10}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => durationRef.current?.focus()}
          />

          <FormField
            ref={durationRef}
            label="Duration in minutes"
            value={values.duration}
            onChangeText={(text) => set('duration', text)}
            error={visibleErrors.duration}
            placeholder="e.g. 45 or 11,5"
            keyboardType="decimal-pad"
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          <Text style={[styles.label, { color: theme.text }]}>
            Category
          </Text>

          <View style={styles.chips}>
            {categories.map((category) => (
              <FilterChip
                key={category}
                label={category}
                selected={values.category === category}
                onPress={() => set('category', category)}
              />
            ))}
          </View>

          {visibleErrors.category ? (
            <Text
              accessibilityLiveRegion="polite"
              style={{ color: theme.danger }}
            >
              {visibleErrors.category}
            </Text>
          ) : null}

          <View style={styles.switchRow}>
            <Text style={[styles.label, { color: theme.text }]}>
              Add notes
            </Text>

            <Switch
              accessibilityLabel="Add notes"
              value={values.hasNotes}
              onValueChange={(value) => set('hasNotes', value)}
              trackColor={{
                false: theme.border,
                true: theme.primary,
              }}
            />
          </View>

          {values.hasNotes ? (
            <FormField
              label="Notes"
              value={values.notes}
              onChangeText={(text) => set('notes', text)}
              placeholder="How did the workout go?"
              multiline
              maxLength={2000}
              textAlignVertical="top"
              style={styles.notes}
            />
          ) : null}

          {saveError ? (
            <Text
              accessibilityLiveRegion="polite"
              style={{ color: theme.danger }}
            >
              {saveError}
            </Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={submitLabel}
            accessibilityState={{
              disabled: saving,
              busy: saving,
            }}
            disabled={saving}
            onPress={submit}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.primary },
              (pressed || saving) && { opacity: 0.7 },
            ]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text
                style={[styles.label, { color: theme.onPrimary }]}
              >
                {submitLabel}
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
  },
  inner: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  label: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  notes: {
    minHeight: 120,
  },
  button: {
    minHeight: 48,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});