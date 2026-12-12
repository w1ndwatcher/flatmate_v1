import { SymbolView } from 'expo-symbols';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

export function ErrorMessage({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.box}>
      <SymbolView
        name={{ ios: 'exclamationmark.circle', android: 'error', web: 'error' }}
        size={20}
        tintColor={Colors.text}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Radius.small,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
  },
  text: { flex: 1, color: Colors.text, fontSize: 14, lineHeight: 20 },
});
