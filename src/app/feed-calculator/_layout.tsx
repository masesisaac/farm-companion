import { HeaderBackButton } from '@react-navigation/elements';
import { router } from 'expo-router';
import { Stack } from 'expo-router/stack';

import { useTheme } from '@/hooks/use-theme';

export default function FeedCalculatorLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerBackButtonDisplayMode: 'minimal',
        headerTintColor: theme.text,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Feed Calculator',
          headerLeft: (props) => (
            <HeaderBackButton
              {...props}
              displayMode="minimal"
              tintColor={theme.text}
              onPress={() => router.back()}
            />
          ),
        }}
      />
      <Stack.Screen name="results" options={{ title: 'Results' }} />
    </Stack>
  );
}
