import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorMessage } from '@/components/ErrorMessage';
import { Colors, Radius, Spacing } from '@/constants/theme';

type Props = {
  photos: string[];
  max: number;
  addLabel: string;
  onChange: (photos: string[]) => void;
};

/** Square photo tiles picked from the phone's gallery. Nothing is uploaded here. */
export function PhotoGrid({ photos, max, addLabel, onChange }: Props) {
  const [error, setError] = useState<string | null>(null);

  async function pick() {
    setError(null);
    const remaining = max - photos.length;
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        // A single photo can be cropped; a multiple selection can't.
        ...(max === 1
          ? { allowsEditing: true, aspect: [1, 1] as [number, number] }
          : { allowsMultipleSelection: remaining > 1, selectionLimit: remaining }),
      });
      if (result.canceled) return;
      onChange([...photos, ...result.assets.map((asset) => asset.uri)].slice(0, max));
    } catch {
      setError('Could not open your photos. Please try again.');
    }
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.grid}>
        {photos.map((uri, index) => (
          <View key={uri} style={styles.tile}>
            <Image
              source={{ uri }}
              contentFit="cover"
              accessibilityLabel={`Photo ${index + 1}`}
              style={styles.image}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove photo ${index + 1}`}
              onPress={() => onChange(photos.filter((photo) => photo !== uri))}
              style={styles.remove}>
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        ))}
        {photos.length < max && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={addLabel}
            onPress={pick}
            style={[styles.tile, styles.add]}>
            <SymbolView
              name={{
                ios: 'photo.badge.plus',
                android: 'add_photo_alternate',
                web: 'add_photo_alternate',
              }}
              size={32}
              tintColor={Colors.text}
            />
            <Text style={styles.addText}>{addLabel}</Text>
          </Pressable>
        )}
      </View>
      <ErrorMessage message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.two },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three },
  tile: { width: '47%', aspectRatio: 1, borderRadius: Radius.medium, overflow: 'hidden' },
  image: { flex: 1 },
  remove: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFFE6',
  },
  removeText: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  add: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.two,
    backgroundColor: Colors.surface,
  },
  addText: { color: Colors.text, fontSize: 14, textAlign: 'center' },
});
