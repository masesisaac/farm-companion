import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';

export default function FeedCalculatorScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Feed Calculator', headerBackTitle: 'Tools' }} />
      <ThemedView style={[styles.container, { backgroundColor: theme.background }]} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
