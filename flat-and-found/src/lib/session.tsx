import { createContext, use, useState, type ReactNode } from 'react';

import { api } from '@/api';
import type { Profile, ProfileDraft } from '@/lib/profile';

type Session = {
  signedIn: boolean;
  onboarded: boolean;
  draft: ProfileDraft;
  signIn(): void;
  updateDraft(changes: ProfileDraft): void;
  /** Saves the profile with any last changes and opens the app. */
  finishOnboarding(changes: ProfileDraft): Promise<void>;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [draft, setDraft] = useState<ProfileDraft>({});

  const session: Session = {
    signedIn,
    onboarded,
    draft,
    signIn: () => setSignedIn(true),
    updateDraft: (changes) => setDraft((current) => ({ ...current, ...changes })),
    async finishOnboarding(changes) {
      const profile = { ...draft, ...changes };
      if (profile.role === 'seeker') profile.placePhotos = [];
      // Each onboarding step fills its own fields before letting the user continue.
      await api.profiles.save(profile as Profile);
      setDraft(profile);
      setOnboarded(true);
    },
  };

  return <SessionContext value={session}>{children}</SessionContext>;
}

export function useSession(): Session {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider');
  return session;
}
