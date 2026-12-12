import { DefaultTheme } from 'expo-router';

import { Colors } from '@/constants/theme';

export const NavigationTheme: typeof DefaultTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.text,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.text,
  },
};
