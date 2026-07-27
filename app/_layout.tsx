import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useHubStore } from '../stores/useHubStore';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { hydrate, isHydrated, isUnlocked } = useHubStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!isHydrated) return;

    const inPin = segments[0] === 'pin';

    if (!isUnlocked && !inPin) {
      router.replace('/pin');
      return;
    }

    if (isUnlocked && inPin) {
      router.replace('/(tabs)');
    }
  }, [isHydrated, isUnlocked, segments, router]);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0A0A0A' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="pin" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="webview" />
      </Stack>
    </>
  );
}
