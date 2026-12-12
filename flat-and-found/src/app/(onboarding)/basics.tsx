import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { ChipSelect } from '@/components/ChipSelect';
import { PhotoGrid } from '@/components/PhotoGrid';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { Colors, Spacing } from '@/constants/theme';
import { GENDERS } from '@/data/options';
import { useSession } from '@/lib/session';

export default function BasicsScreen() {
  const { draft, updateDraft } = useSession();
  const [name, setName] = useState(draft.name ?? '');
  const [gender, setGender] = useState(draft.gender);
  const [bio, setBio] = useState(draft.bio ?? '');
  const [avatarUri, setAvatarUri] = useState(draft.avatarUri ?? null);

  const complete = name.trim().length >= 2 && gender !== undefined;

  function next() {
    updateDraft({ name: name.trim(), gender, bio: bio.trim(), avatarUri });
    router.push('/location');
  }

  return (
    <Screen title="About you">
      <TextField
        label="First name"
        placeholder="e.g. Priya"
        autoCapitalize="words"
        autoComplete="given-name"
        maxLength={40}
        value={name}
        onChangeText={setName}
      />
      <ChipSelect label="Gender" options={GENDERS} value={gender} onChange={setGender} />
      <TextField
        label="Short bio (optional)"
        placeholder="Your work or studies, and what you’re like at home"
        multiline
        maxLength={300}
        value={bio}
        onChangeText={setBio}
        style={styles.bio}
      />
      <Text style={styles.label}>Profile photo (optional)</Text>
      <PhotoGrid
        photos={avatarUri ? [avatarUri] : []}
        max={1}
        addLabel="Add profile photo"
        onChange={(photos) => setAvatarUri(photos[0] ?? null)}
      />
      <Button label="Continue" onPress={next} disabled={!complete} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  bio: { minHeight: 96, paddingVertical: Spacing.three, textAlignVertical: 'top' },
  label: { color: Colors.text, fontSize: 14, fontWeight: '600' },
});
