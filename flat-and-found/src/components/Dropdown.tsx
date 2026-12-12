import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Radius, Spacing } from '@/constants/theme';
import type { Option } from '@/data/options';

type Props = {
  label: string;
  placeholder: string;
  options: readonly Option[];
  value: string | undefined;
  onChange: (value: string) => void;
};

/**
 * A field that opens its options in a bottom sheet. Built from React Native's own views,
 * so it doesn't depend on which native controls the installed Expo Go includes.
 */
export function Dropdown({ label, placeholder, options, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const [reduceMotion, setReduceMotion] = useState(false);
  const selectedLabel = options.find((option) => option.value === value)?.label;
  const close = () => setOpen(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => listener.remove();
  }, []);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={{ text: selectedLabel ?? placeholder }}
        onPress={() => {
          Keyboard.dismiss();
          setOpen(true);
        }}
        style={styles.box}>
        <Text style={[styles.value, !selectedLabel && styles.placeholder]}>
          {selectedLabel ?? placeholder}
        </Text>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'arrow_drop_down', web: 'arrow_drop_down' }}
          size={24}
          tintColor={Colors.text}
        />
      </Pressable>

      <Modal
        visible={open}
        transparent
        statusBarTranslucent
        navigationBarTranslucent
        animationType={reduceMotion ? 'none' : 'slide'}
        onRequestClose={close}>
        <View style={[styles.overlay, { paddingTop: insets.top }]}>
          <Pressable accessibilityLabel="Close" onPress={close} style={styles.backdrop} />
          <View accessibilityViewIsModal style={styles.sheet}>
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>
                {label}
              </Text>
              <Pressable accessibilityRole="button" onPress={close} style={styles.close}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>
            <FlatList
              data={options}
              keyExtractor={(option) => option.value}
              contentContainerStyle={{ paddingBottom: Spacing.three + insets.bottom }}
              renderItem={({ item }) => {
                const selected = item.value === value;
                return (
                  <Pressable
                    accessibilityRole="radio"
                    accessibilityLabel={item.label}
                    accessibilityState={{ checked: selected }}
                    android_ripple={{ color: Colors.background }}
                    onPress={() => {
                      onChange(item.value);
                      close();
                    }}
                    style={[styles.option, selected && styles.selected]}>
                    <Text style={styles.value}>{item.label}</Text>
                    {selected && (
                      <SymbolView
                        name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                        size={24}
                        tintColor={Colors.text}
                      />
                    )}
                  </Pressable>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.two },
  label: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  box: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.small,
    backgroundColor: Colors.surface,
  },
  value: { flex: 1, color: Colors.text, fontSize: 16 },
  placeholder: { opacity: 0.5 },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: Colors.scrim },
  backdrop: { flex: 1 },
  sheet: {
    maxHeight: '75%',
    borderTopLeftRadius: Radius.large,
    borderTopRightRadius: Radius.large,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    backgroundColor: Colors.secondary,
  },
  title: { flex: 1, color: Colors.text, fontSize: 18, fontWeight: '600' },
  close: { minHeight: 48, justifyContent: 'center', paddingLeft: Spacing.three },
  closeText: { color: Colors.text, fontSize: 16, fontWeight: '600' },
  option: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  selected: { backgroundColor: Colors.background },
});
