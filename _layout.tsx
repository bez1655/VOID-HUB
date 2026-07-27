import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useHubStore } from '../stores/useHubStore'; // Убедитесь, что путь к store правильный
import '../global.css';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { hydrate, isHydrated, isUnlocked } = useHubStore();

  // Восстанавливаем данные (ПИН и Избранное) при запуске
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Логика блокировки и редиректов
  useEffect(() => {
    if (!isHydrated) return;

    const inPin = segments[0] === 'pin';

    // Если приложение не разблокировано и мы не на экране ПИН-кода -> кидаем на экран ПИН-кода
    if (!isUnlocked && !inPin) {
      router.replace('/pin');
      return;
    }

    // Если разблокировано и мы всё ещё на экране ПИН-кода -> пускаем в приложение
    if (isUnlocked && inPin) {
      router.replace('/(tabs)'); // Исправлено: переход в корень вкладок (на index.tsx)
    }
  }, [isHydrated, isUnlocked, segments, router]);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false, // Полностью выключаем системные заголовки во всём приложении
          contentStyle: { backgroundColor: '#0A0A0A' }, // Единый цвет фона VOID X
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
