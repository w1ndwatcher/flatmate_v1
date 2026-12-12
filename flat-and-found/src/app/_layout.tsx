import { Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { NavigationTheme } from '@/constants/navigation';
import { Colors } from '@/constants/theme';
import { SessionProvider, useSession } from '@/lib/session';

export default function RootLayout() {
  return (
    <ThemeProvider value={NavigationTheme}>
      <StatusBar style="dark" />
      <SessionProvider>
        <RootStack />
      </SessionProvider>
    </ThemeProvider>
  );
}

function RootStack() {
  const { signedIn, onboarded } = useSession();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* When a guard flips, the router shows the first screen still allowed. */}
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && !onboarded}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && onboarded}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Screen
        name="terms"
        options={{
          presentation: 'modal',
          headerShown: true,
          title: 'Terms and privacy',
          headerStyle: { backgroundColor: Colors.background },
        }}
      />
    </Stack>
  );
}
