import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ToolsScreen() {
  const theme = useTheme();

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.contentContainer}
    >
      <ThemedView style={styles.container}>
        <ThemedText type="subtitle">Tools</ThemedText>

        <ThemedView style={styles.toolGrid}>
          <Link href="/feed-calculator" asChild>
            <Pressable style={({ pressed }) => [styles.toolButton, pressed && styles.pressed]}>
              <ThemedView type="backgroundElement" style={styles.toolCard}>
                <Ionicons name="calculator-outline" size={28} color={theme.text} />
                <ThemedText type="smallBold" style={styles.toolLabel}>
                  Feed Calculator
                </ThemedText>
              </ThemedView>
            </Pressable>
          </Link>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: BottomTabInset + Spacing.five,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.four,
  },
  toolGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  toolButton: {
    width: '31%',
    minWidth: 104,
  },
  pressed: {
    opacity: 0.7,
  },
  toolCard: {
    minHeight: 116,
    borderRadius: Spacing.three,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.three,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.08)',
  },
  toolLabel: {
    textAlign: 'center',
  },
});
