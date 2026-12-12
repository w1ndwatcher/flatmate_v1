import { router } from 'expo-router';
import { useState } from 'react';

import { api } from '@/api';
import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { isIndianMobile } from '@/lib/validation';

export default function PhoneScreen() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function send() {
    if (!isIndianMobile(phone)) {
      setError('Enter a 10-digit mobile number that starts with 6, 7, 8 or 9.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await api.auth.sendOtp(`+91${phone}`);
      router.push({ pathname: '/verify', params: { phone } });
    } catch {
      setError('Could not send the code. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      title="Your phone number"
      hint="We’ll send a 6-digit code. Your number is never shown to other people.">
      <TextField
        label="Mobile number"
        prefix="+91"
        placeholder="98765 43210"
        keyboardType="number-pad"
        autoComplete="tel"
        maxLength={10}
        value={phone}
        onChangeText={(text) => setPhone(text.replace(/\D/g, ''))}
        onSubmitEditing={send}
      />
      <ErrorMessage message={error} />
      <Button label="Send code" onPress={send} busy={busy} />
    </Screen>
  );
}
