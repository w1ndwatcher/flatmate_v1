import { Stack } from 'expo-router';

import { Colors } from '@/constants/theme';
import { useSession } from '@/lib/session';

// The group opens here, not on a later step that is still protected.
export const unstable_settings = { anchor: 'age-terms' };

export default function OnboardingLayout() {
  const { draft } = useSession();
  const accepted = Boolean(draft.termsAcceptedAt);

  return (
    <Stack
      screenOptions={{
        title: '',
        headerShadowVisible: false,
        headerStyle: { backgroundColor: Colors.background },
      }}>
      <Stack.Screen name="age-terms" />
      <Stack.Protected guard={accepted}>
        <Stack.Screen name="role" />
        <Stack.Screen name="basics" />
        <Stack.Screen name="location" />
        <Stack.Screen name="preferences" />
      </Stack.Protected>
      <Stack.Protected guard={accepted && draft.role === 'lister'}>
        <Stack.Screen name="photos" />
      </Stack.Protected>
    </Stack>
  );
}
