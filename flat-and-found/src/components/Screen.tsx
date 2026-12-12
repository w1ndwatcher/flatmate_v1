import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

type Props = {
  title: string;
  hint?: string;
  /** Set on screens without a header, so content clears the status bar. */
  padTop?: boolean;
  children: ReactNode;
};

export function Screen({ title, hint, padTop, children }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.fill}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: Spacing.four + (padTop ? insets.top : 0),
            paddingBottom: Spacing.four + insets.bottom,
          },
        ]}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {hint && <Text style={styles.hint}>{hint}</Text>}
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1, gap: Spacing.three, paddingHorizontal: Spacing.four },
  title: { color: Colors.text, fontSize: 26, fontWeight: '600' },
  hint: { color: Colors.text, fontSize: 16, lineHeight: 24 },
});
