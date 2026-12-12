import { ageOn, fromIsoDate, isIndianMobile, toIsoDate } from '@/lib/validation';

test('age turns over on the birthday, not before', () => {
  const dob = new Date(2008, 11, 13);
  expect(ageOn(dob, new Date(2026, 11, 12))).toBe(17);
  expect(ageOn(dob, new Date(2026, 11, 13))).toBe(18);
});

test('only 10-digit Indian mobile numbers pass', () => {
  expect(isIndianMobile('9876543210')).toBe(true);
  expect(isIndianMobile('5876543210')).toBe(false);
  expect(isIndianMobile('987654321')).toBe(false);
});

test('a date of birth keeps its calendar day', () => {
  expect(toIsoDate(fromIsoDate('2000-01-05'))).toBe('2000-01-05');
});
