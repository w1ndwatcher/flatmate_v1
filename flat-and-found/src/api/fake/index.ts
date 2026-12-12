import type { Api } from '@/api/types';
import type { Profile } from '@/lib/profile';

export const FAKE_OTP = '123456';

let savedProfile: Profile | null = null;

/** Keeps everything in memory, so a reload starts again from the welcome screen. */
export const fakeApi: Api = {
  auth: {
    async sendOtp() {},
    async verifyOtp(_phone, code) {
      if (code !== FAKE_OTP) throw new Error('That code is not right. Check it and try again.');
    },
  },
  profiles: {
    async save(profile) {
      savedProfile = profile;
    },
  },
};

export const getSavedProfile = () => savedProfile;
