import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { PhotoGrid } from '@/components/PhotoGrid';
import { Screen } from '@/components/Screen';
import { Colors } from '@/constants/theme';
import { MAX_PLACE_PHOTOS } from '@/lib/profile';
import { useSession } from '@/lib/session';

export default function PhotosScreen() {
  const { draft, updateDraft, finishOnboarding } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const photos = draft.placePhotos ?? [];
  const missing = photos.length === 0;

  async function finish() {
    setBusy(true);
    setError(null);
    try {
      await finishOnboarding({});
    } catch {
      setError('Could not save your profile. Please try again.');
      setBusy(false);
    }
  }

  return (
    <Screen
      title="Photos of your place"
      hint={`Add 1 to ${MAX_PLACE_PHOTOS}. Show the room and shared spaces. Avoid house numbers and people.`}>
      <PhotoGrid
        photos={photos}
        max={MAX_PLACE_PHOTOS}
        addLabel="Add photos"
        onChange={(placePhotos) => updateDraft({ placePhotos })}
      />
      <ErrorMessage message={error} />
      {missing && <Text style={styles.note}>Add at least one photo to finish.</Text>}
      <Button label="Finish" onPress={finish} busy={busy} disabled={missing} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { color: Colors.text, fontSize: 14 },
});
