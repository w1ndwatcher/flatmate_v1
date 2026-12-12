import { router } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import type { Role } from '@/lib/profile';
import { useSession } from '@/lib/session';

const ROLES: { value: Role; title: string; detail: string; icon: SymbolViewProps['name'] }[] = [
  {
    value: 'lister',
    title: 'I have a place',
    detail: 'I want to find a flatmate.',
    icon: { ios: 'house', android: 'home', web: 'home' },
  },
  {
    value: 'seeker',
    title: 'I’m looking',
    detail: 'I want to find a room or flat.',
    icon: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  },
];

export default function RoleScreen() {
  const { draft, updateDraft } = useSession();
  const [role, setRole] = useState(draft.role);

  function next() {
    updateDraft({ role });
    router.push('/basics');
  }

  return (
    <Screen title="What brings you here?">
      <View accessibilityRole="radiogroup" style={styles.list}>
        {ROLES.map((option) => {
          const selected = option.value === role;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityLabel={option.title}
              accessibilityState={{ checked: selected }}
              onPress={() => setRole(option.value)}
              style={[styles.card, selected && styles.selected]}>
              <SymbolView name={option.icon} size={32} tintColor={Colors.text} />
              <View style={styles.cardText}>
                <Text style={styles.title}>{option.title}</Text>
                <Text style={styles.detail}>{option.detail}</Text>
              </View>
              <SymbolView
                name={
                  selected
                    ? {
                        ios: 'largecircle.fill.circle',
                        android: 'radio_button_checked',
                        web: 'radio_button_checked',
                      }
                    : {
                        ios: 'circle',
                        android: 'radio_button_unchecked',
                        web: 'radio_button_unchecked',
                      }
                }
                size={24}
                tintColor={Colors.text}
              />
            </Pressable>
          );
        })}
      </View>
      <Button label="Continue" onPress={next} disabled={!role} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: Spacing.three },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
    borderRadius: Radius.medium,
    borderWidth: 2,
    borderColor: Colors.surface,
    backgroundColor: Colors.surface,
  },
  selected: { borderColor: Colors.text, backgroundColor: Colors.secondary },
  cardText: { flex: 1, gap: Spacing.one },
  title: { color: Colors.text, fontSize: 18, fontWeight: '600' },
  detail: { color: Colors.text, fontSize: 14 },
});
