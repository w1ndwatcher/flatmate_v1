import type { Profile } from '@/lib/profile';

/** The one data interface screens use. `fake/` now, `supabase/` from milestone 6. */
export type Api = {
  auth: {
    sendOtp(phone: string): Promise<void>;
    verifyOtp(phone: string, code: string): Promise<void>;
  };
  profiles: {
    save(profile: Profile): Promise<void>;
  };
};
