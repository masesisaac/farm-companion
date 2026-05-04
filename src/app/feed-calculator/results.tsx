import { StyleSheet } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';

export default function FeedCalculatorResultsScreen() {
  const theme = useTheme();

  return <ThemedView style={[styles.container, { backgroundColor: theme.background }]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
