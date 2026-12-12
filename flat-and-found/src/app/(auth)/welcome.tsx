import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <Screen title="Flat & Found" hint="Find a flatmate or a room you’ll be happy in." padTop>
      <View style={styles.art}>
        <View style={styles.circle}>
          <SymbolView
            name={{ ios: 'house', android: 'home', web: 'home' }}
            size={72}
            tintColor={Colors.text}
          />
        </View>
      </View>
      <Button label="Continue with phone" onPress={() => router.push('/phone')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  art: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: Spacing.five },
  circle: {
    width: 160,
    height: 160,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
  },
});
