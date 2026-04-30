import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // Stack means screens can be pushed on top of each other.
    // The tab navigator lives inside this stack as the main screen.
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}