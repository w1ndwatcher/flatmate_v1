export type Gender = 'male' | 'female';
export type Role = 'lister' | 'seeker';
export type FlatmateGender = Gender | 'any';

/** Each answer is a habit and, in some, what the person accepts in a flatmate. */
export type Lifestyle = {
  sleep: 'early_same' | 'late_same' | 'early_any' | 'late_any' | 'flexible';
  cleaning: 'spotless' | 'tidy' | 'relaxed';
  smoking: 'no_strict' | 'no_ok' | 'outside' | 'smoker';
  drinking: 'no_strict' | 'no_ok' | 'occasional' | 'often';
  diet: 'veg_strict' | 'veg_ok' | 'egg' | 'nonveg' | 'vegan';
  pets: 'have' | 'love' | 'some' | 'none';
};

export type Profile = Lifestyle & {
  name: string;
  /** YYYY-MM-DD */
  dob: string;
  gender: Gender;
  role: Role;
  bio: string;
  avatarUri: string | null;
  state: string;
  city: string;
  /** Empty when the city has no area list. */
  area: string;
  /** Monthly, in rupees. Seekers only. */
  budgetMin: number;
  budgetMax: number;
  /** Monthly, in rupees. Listers only. */
  rent: number;
  flatmateGender: FlatmateGender;
  /** Local files until photo upload arrives in milestone 7. Listers only. */
  placePhotos: string[];
  termsAcceptedAt: string;
};

export type ProfileDraft = Partial<Profile>;

export const MAX_PLACE_PHOTOS = 4;
