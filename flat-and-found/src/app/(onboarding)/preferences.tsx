import { router } from 'expo-router';
import { useState } from 'react';

import { BudgetSlider } from '@/components/BudgetSlider';
import { Button } from '@/components/Button';
import { ChipSelect } from '@/components/ChipSelect';
import { Dropdown } from '@/components/Dropdown';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Screen } from '@/components/Screen';
import { FLATMATE_GENDERS, LIFESTYLE } from '@/data/options';
import type { ProfileDraft } from '@/lib/profile';
import { useSession } from '@/lib/session';

export default function PreferencesScreen() {
  const { draft, updateDraft, finishOnboarding } = useSession();
  const lister = draft.role === 'lister';
  const [answers, setAnswers] = useState<ProfileDraft>(() => ({
    budgetMin: 5000,
    budgetMax: 15000,
    rent: 12000,
    ...draft,
  }));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const change = (changes: ProfileDraft) => setAnswers((current) => ({ ...current, ...changes }));
  const complete =
    answers.flatmateGender !== undefined && LIFESTYLE.every(({ key }) => answers[key]);

  async function next() {
    if (lister) {
      updateDraft(answers);
      router.push('/photos');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await finishOnboarding(answers);
    } catch {
      setError('Could not save your profile. Please try again.');
      setBusy(false);
    }
  }

  return (
    <Screen title="Your preferences" hint="Pick what sounds most like you. We use it to find compatible flatmates.">
      {lister ? (
        <BudgetSlider label="Rent" value={answers.rent!} onChange={(rent) => change({ rent })} />
      ) : (
        <>
          <BudgetSlider
            label="Minimum budget"
            value={answers.budgetMin!}
            onChange={(budgetMin) =>
              change({ budgetMin, budgetMax: Math.max(budgetMin, answers.budgetMax!) })
            }
          />
          <BudgetSlider
            label="Maximum budget"
            value={answers.budgetMax!}
            onChange={(budgetMax) =>
              change({ budgetMax, budgetMin: Math.min(budgetMax, answers.budgetMin!) })
            }
          />
        </>
      )}
      <ChipSelect
        label="Flatmate’s gender"
        options={FLATMATE_GENDERS}
        value={answers.flatmateGender}
        onChange={(flatmateGender) => change({ flatmateGender })}
      />
      {LIFESTYLE.map(({ key, label, options }) => (
        <Dropdown
          key={key}
          label={label}
          placeholder="Select one"
          options={options}
          value={answers[key]}
          onChange={(value) => change({ [key]: value })}
        />
      ))}
      <ErrorMessage message={error} />
      <Button
        label={lister ? 'Continue' : 'Finish'}
        onPress={next}
        busy={busy}
        disabled={!complete}
      />
    </Screen>
  );
}
