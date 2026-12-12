import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { api } from '@/api';
import { FAKE_OTP } from '@/api/fake';
import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { useSession } from '@/lib/session';

export default function VerifyScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { signIn } = useSession();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function verify() {
    setBusy(true);
    setError(null);
    try {
      await api.auth.verifyOtp(`+91${phone}`, code);
      signIn();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not check the code. Try again.');
      setBusy(false);
    }
  }

  return (
    <Screen title="Enter the code" hint={`Sent to +91 ${phone}. Test code: ${FAKE_OTP}`}>
      <TextField
        label="6-digit code"
        placeholder="000000"
        keyboardType="number-pad"
        autoComplete="sms-otp"
        maxLength={6}
        value={code}
        onChangeText={(text) => setCode(text.replace(/\D/g, ''))}
      />
      <ErrorMessage message={error} />
      <Button label="Verify" onPress={verify} busy={busy} disabled={code.length < 6} />
    </Screen>
  );
}
