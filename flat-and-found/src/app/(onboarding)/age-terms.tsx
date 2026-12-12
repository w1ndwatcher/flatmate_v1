import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { Link, router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { useSession } from '@/lib/session';
import { ageOn, fromIsoDate, MINIMUM_AGE, toIsoDate } from '@/lib/validation';

export default function AgeTermsScreen() {
  const { draft, updateDraft } = useSession();
  const [dob, setDob] = useState<Date | null>(draft.dob ? fromIsoDate(draft.dob) : null);
  const [accepted, setAccepted] = useState(Boolean(draft.termsAcceptedAt));
  const [picking, setPicking] = useState(false);

  const tooYoung = dob !== null && ageOn(dob, new Date()) < MINIMUM_AGE;
  const dobText = dob?.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  function next() {
    if (!dob || tooYoung || !accepted) return;
    updateDraft({ dob: toIsoDate(dob), termsAcceptedAt: new Date().toISOString() });
    router.push('/role');
  }

  return (
    <Screen title="How old are you?" hint="You must be 18 or older to use Flat & Found.">
      <View style={styles.field}>
        <Text style={styles.label}>Date of birth</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Date of birth"
          accessibilityValue={{ text: dobText ?? 'Not chosen' }}
          onPress={() => setPicking(true)}
          style={styles.dateBox}>
          <SymbolView
            name={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }}
            size={24}
            tintColor={Colors.text}
          />
          <Text style={styles.dateText}>{dobText ?? 'Choose your date of birth'}</Text>
        </Pressable>
      </View>
      {picking && (
        <DateTimePicker
          mode="date"
          presentation="dialog"
          value={dob ?? new Date(2000, 0, 1)}
          maximumDate={new Date()}
          onValueChange={(_event, date) => {
            setPicking(false);
            setDob(date);
          }}
          onDismiss={() => setPicking(false)}
        />
      )}
      <ErrorMessage message={tooYoung ? 'You need to be 18 or older to use Flat & Found.' : null} />

      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel="I accept the Terms and Privacy Policy"
        accessibilityState={{ checked: accepted }}
        onPress={() => setAccepted(!accepted)}
        style={styles.checkRow}>
        <SymbolView
          name={
            accepted
              ? { ios: 'checkmark.square.fill', android: 'check_box', web: 'check_box' }
              : {
                  ios: 'square',
                  android: 'check_box_outline_blank',
                  web: 'check_box_outline_blank',
                }
          }
          size={28}
          tintColor={Colors.text}
        />
        <Text style={styles.checkText}>I accept the Terms and Privacy Policy</Text>
      </Pressable>
      <Link href="/terms" style={styles.link}>
        Read the Terms and Privacy Policy
      </Link>

      <Button label="Continue" onPress={next} disabled={!dob || tooYoung || !accepted} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.two },
  label: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  dateBox: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.small,
    backgroundColor: Colors.surface,
  },
  dateText: { color: Colors.text, fontSize: 16 },
  checkRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  checkText: { flex: 1, color: Colors.text, fontSize: 16 },
  link: {
    color: Colors.text,
    fontSize: 16,
    textDecorationLine: 'underline',
    paddingVertical: Spacing.two,
  },
});
