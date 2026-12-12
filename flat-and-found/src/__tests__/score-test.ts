import type { Lifestyle } from '@/lib/profile';
import { scoreLifestyle } from '@/lib/score';

const me: Lifestyle = {
  sleep: 'early_same',
  cleaning: 'tidy',
  smoking: 'no_strict',
  drinking: 'no_ok',
  diet: 'veg_strict',
  pets: 'none',
};

test('matching habits get all the lifestyle points', () => {
  expect(scoreLifestyle(me, me)).toEqual({ points: 45, conflicts: [] });
});

test('a broken strict choice loses that topic and is reported, for both people', () => {
  const smoker: Lifestyle = { ...me, smoking: 'outside' };
  const mine = scoreLifestyle(me, smoker);
  const theirs = scoreLifestyle(smoker, me);

  expect(mine.points).toBe(40);
  expect(mine.conflicts).toEqual([
    {
      topic: 'Smoking',
      mine: 'I don’t smoke, prefer non-smokers',
      theirs: 'I smoke, only outside',
    },
  ]);
  expect(theirs.points).toBe(40);
  expect(theirs.conflicts[0].mine).toBe('I smoke, only outside');
});

test('every strict choice can conflict at once without going below zero', () => {
  const opposite: Lifestyle = {
    sleep: 'late_same',
    cleaning: 'spotless',
    smoking: 'smoker',
    drinking: 'often',
    diet: 'nonveg',
    pets: 'have',
  };
  const strict: Lifestyle = { ...me, drinking: 'no_strict' };
  const result = scoreLifestyle(strict, opposite);

  expect(result.points).toBe(0);
  expect(result.conflicts.map((conflict) => conflict.topic)).toEqual([
    'Sleep',
    'Tidiness',
    'Smoking',
    'Drinking',
    'Food',
    'Pets',
  ]);
});

test('differences without a strict choice only cost half', () => {
  const easy: Lifestyle = { ...me, sleep: 'early_any', cleaning: 'relaxed' };
  const other: Lifestyle = { ...me, sleep: 'late_any' };

  expect(scoreLifestyle(easy, other)).toEqual({ points: 32.5, conflicts: [] });
});

test('vegan suits a flatmate who needs a vegetarian one', () => {
  expect(scoreLifestyle(me, { ...me, diet: 'vegan' }).conflicts).toEqual([]);
});
