import { useState } from 'react';

import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { PhotoGrid } from '@/components/PhotoGrid';
import { Screen } from '@/components/Screen';
import { MAX_PLACE_PHOTOS } from '@/lib/profile';
import { useSession } from '@/lib/session';

export default function PhotosScreen() {
  const { draft, updateDraft, finishOnboarding } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      hint={`Add up to ${MAX_PLACE_PHOTOS}. Show the room and shared spaces. Avoid house numbers and people.`}>
      <PhotoGrid
        photos={draft.placePhotos ?? []}
        max={MAX_PLACE_PHOTOS}
        addLabel="Add photos"
        onChange={(placePhotos) => updateDraft({ placePhotos })}
      />
      <ErrorMessage message={error} />
      <Button label="Finish" onPress={finish} busy={busy} />
    </Screen>
  );
}
