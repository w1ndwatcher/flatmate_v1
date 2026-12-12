import { Host, Slider } from '@expo/ui';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { formatRupees } from '@/lib/validation';

const RUPEES_MIN = 2000;
const RUPEES_MAX = 100000;
const STEP = 500;

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
};

export function BudgetSlider({ label, value, onChange }: Props) {
  return (
    <View style={styles.field}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{formatRupees(value)} / month</Text>
      </View>
      <Host matchContents={{ vertical: true }} colorScheme="light" seedColor={Colors.primary}>
        {/* Rounded here because Android draws a tick for every `step` of the native slider. */}
        <Slider
          value={value}
          min={RUPEES_MIN}
          max={RUPEES_MAX}
          onValueChange={(next) => onChange(Math.round(next / STEP) * STEP)}
        />
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.two },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: Spacing.two },
  label: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  value: { color: Colors.text, fontSize: 18, fontWeight: '600' },
});
