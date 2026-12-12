import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  /** Fixed text before the input, such as a dialling code. */
  prefix?: string;
};

export function TextField({ label, prefix, style, ...inputProps }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.box}>
        {prefix && <Text style={styles.prefix}>{prefix}</Text>}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor="#00000080"
          selectionColor={Colors.primary}
          style={[styles.input, style]}
          {...inputProps}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.two },
  label: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.small,
    backgroundColor: Colors.surface,
  },
  prefix: { color: Colors.text, fontSize: 16, fontWeight: '600' },
  input: { flex: 1, minHeight: 48, color: Colors.text, fontSize: 16 },
});
