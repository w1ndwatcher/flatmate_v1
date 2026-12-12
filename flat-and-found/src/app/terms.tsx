import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

const SECTIONS = [
  [
    'Draft',
    'This is a placeholder. The final terms and privacy policy will replace it before launch.',
  ],
  ['Who can join', 'You must be 18 or older. Give true details about yourself and your place.'],
  [
    'Behaviour',
    'Be respectful. No harassment, scams or illegal listings. Accounts that break these rules can be removed.',
  ],
  [
    'What others see',
    'Your name, age, photos, area and preferences. Never your phone number, exact address or coordinates.',
  ],
  ['Your choices', 'You can report, block or unmatch anyone, and delete your account.'],
  [
    'Safety',
    'We do not verify people yet. Meet in a public place first and never pay money before seeing a place.',
  ],
] as const;

export default function TermsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, { paddingBottom: Spacing.four + insets.bottom }]}>
      {SECTIONS.map(([title, body]) => (
        <Text key={title} style={styles.body}>
          <Text style={styles.title}>{`${title}\n`}</Text>
          {body}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: Spacing.four, padding: Spacing.four },
  title: { fontSize: 18, fontWeight: '600' },
  body: { color: Colors.text, fontSize: 16, lineHeight: 26 },
});
