import { router } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { WelcomeIllustration } from '@/components/WelcomeIllustration';
import { Colors, Radius, Spacing } from '@/constants/theme';

const HIGHLIGHTS: { text: string; icon: SymbolViewProps['name'] }[] = [
  {
    text: 'Match on habits',
    icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  },
  {
    text: 'Chat after a mutual like',
    icon: { ios: 'bubble.left.and.bubble.right', android: 'forum', web: 'forum' },
  },
  {
    text: 'Your address stays private',
    icon: { ios: 'lock', android: 'lock', web: 'lock' },
  },
];

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  // Shrinks with the screen so the text and button keep their room.
  const artHeight = Math.min(Math.max(height * 0.3, 140), 280);

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.three }]}>
        <Text style={styles.brand}>Flat & Found</Text>
        <Text accessibilityRole="header" style={styles.headline}>
          Find a flat. Find your people.
        </Text>
        <Animated.View entering={FadeIn.duration(500)} style={styles.art}>
          <WelcomeIllustration height={artHeight} />
        </Animated.View>
        <View style={styles.highlights}>
          {HIGHLIGHTS.map(({ text, icon }, index) => (
            <Animated.View
              key={text}
              entering={FadeInDown.delay(150 + index * 120).duration(350)}
              style={styles.highlight}>
              <View style={styles.iconCircle}>
                <SymbolView name={icon} size={22} tintColor={Colors.text} />
              </View>
              <Text style={styles.highlightText}>{text}</Text>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
      {/* Outside the scroll view, so it stays in reach on small screens and large text. */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.three }]}>
        <Button label="Continue with phone" onPress={() => router.push('/phone')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: Spacing.three, paddingHorizontal: Spacing.four },
  brand: { color: Colors.text, fontSize: 14, fontWeight: '600', textAlign: 'center' },
  headline: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    textAlign: 'center',
  },
  art: { flexGrow: 1, justifyContent: 'center' },
  highlights: { gap: Spacing.two, paddingBottom: Spacing.two },
  highlight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
  },
  highlightText: { flex: 1, color: Colors.text, fontSize: 16 },
  footer: { paddingHorizontal: Spacing.four, paddingTop: Spacing.two },
});
