import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

type Props = {
  icon: SymbolViewProps['name'];
  title: string;
  message: string;
};

export function EmptyState({ icon, title, message }: Props) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.container}>
      <View style={styles.iconCircle}>
        <SymbolView name={icon} size={48} tintColor={Colors.text} />
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.five,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
  },
  title: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
  message: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});
