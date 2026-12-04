import { StyleSheet, Text, View } from 'react-native';

import { FontSize, Spacing } from '../constants/theme';
import { useTheme } from '../hooks/use-theme';

type Props = {
  title: string;
  message: string;
};

export default function EmptyState({ title, message }: Props) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>
        {title}
      </Text>

      <Text style={[styles.message, { color: theme.muted }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
});