import type { FlatmateGender, Gender, Lifestyle } from '@/lib/profile';

export type Option<T extends string = string> = { label: string; value: T };

export const GENDERS: Option<Gender>[] = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
];

export const FLATMATE_GENDERS: Option<FlatmateGender>[] = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Any', value: 'any' },
];

type Question = {
  [Key in keyof Lifestyle]: {
    key: Key;
    /** Short name, for showing a conflict on a profile. */
    topic: string;
    label: string;
    options: readonly Option<Lifestyle[Key]>[];
  };
}[keyof Lifestyle];

export const LIFESTYLE = [
  {
    key: 'sleep',
    topic: 'Sleep',
    label: 'When do you usually sleep?',
    options: [
      { label: 'Early bird, and I’d like the same', value: 'early_same' },
      { label: 'Night owl, and I’d like the same', value: 'late_same' },
      { label: 'Early bird, any schedule is fine', value: 'early_any' },
      { label: 'Night owl, any schedule is fine', value: 'late_any' },
      { label: 'My timings change, I’m flexible', value: 'flexible' },
    ],
  },
  {
    key: 'cleaning',
    topic: 'Tidiness',
    label: 'How tidy do you like home?',
    options: [
      { label: 'Spotless, and I expect the same', value: 'spotless' },
      { label: 'Tidy, but a little mess is fine', value: 'tidy' },
      { label: 'Relaxed about mess', value: 'relaxed' },
    ],
  },
  {
    key: 'smoking',
    topic: 'Smoking',
    label: 'Smoking',
    options: [
      { label: 'I don’t smoke, prefer non-smokers', value: 'no_strict' },
      { label: 'I don’t smoke, but smokers are fine', value: 'no_ok' },
      { label: 'I smoke, only outside', value: 'outside' },
      { label: 'I smoke, and fine with smokers', value: 'smoker' },
    ],
  },
  {
    key: 'drinking',
    topic: 'Drinking',
    label: 'Drinking',
    options: [
      { label: 'I don’t drink, prefer non-drinkers', value: 'no_strict' },
      { label: 'I don’t drink, but drinkers are fine', value: 'no_ok' },
      { label: 'I drink occasionally', value: 'occasional' },
      { label: 'I drink often', value: 'often' },
    ],
  },
  {
    key: 'diet',
    topic: 'Food',
    label: 'What’s on your plate?',
    options: [
      { label: 'Vegetarian, need a vegetarian flatmate', value: 'veg_strict' },
      { label: 'Vegetarian, non-veg at home is OK', value: 'veg_ok' },
      { label: 'Eggetarian', value: 'egg' },
      { label: 'Non-vegetarian', value: 'nonveg' },
      { label: 'Vegan', value: 'vegan' },
    ],
  },
  {
    key: 'pets',
    topic: 'Pets',
    label: 'How do you feel about pets?',
    options: [
      { label: 'I have a pet', value: 'have' },
      { label: 'No pet, but I love them', value: 'love' },
      { label: 'I’m OK with some pets', value: 'some' },
      { label: 'No pets at home, please', value: 'none' },
    ],
  },
] as const satisfies readonly Question[];
