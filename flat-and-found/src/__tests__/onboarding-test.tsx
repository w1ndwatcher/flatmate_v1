import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import { getSavedProfile } from '@/api/fake';

// Native controls can't be driven from Jest, so each is swapped for a pressable stand-in.
let mockDob = new Date(2000, 0, 1);

jest.mock('@expo/ui/community/datetime-picker', () => {
  const { Text } = jest.requireActual('react-native');
  return {
    DateTimePicker: ({ onValueChange }: { onValueChange: (e: null, date: Date) => void }) => (
      <Text onPress={() => onValueChange(null, mockDob)}>pick date</Text>
    ),
  };
});

jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: async () => ({ canceled: false, assets: [{ uri: 'file:///room.jpg' }] }),
}));

jest.mock('@/components/BudgetSlider', () => ({ BudgetSlider: () => null }));

const press = (name: string) => fireEvent.press(screen.getByRole('button', { name }));
const choose = (name: string) => fireEvent.press(screen.getByRole('radio', { name }));
const tap = (text: string) => fireEvent.press(screen.getByText(text));
const type = (label: string, text: string) =>
  fireEvent.changeText(screen.getByLabelText(label), text);

// Opens a dropdown's bottom sheet and picks one option.
async function pick(label: string, option: string) {
  await press(label);
  await choose(option);
}

async function signIn() {
  await renderRouter('./src/app');
  expect(screen).toHavePathname('/welcome');
  await press('Continue with phone');
  await type('Mobile number', '9876543210');
  await press('Send code');
  await type('6-digit code', '123456');
  await press('Verify');
  expect(screen).toHavePathname('/age-terms');
}

async function enterDob(date: Date) {
  mockDob = date;
  await press('Date of birth');
  await tap('pick date');
}

const acceptTerms = () =>
  fireEvent.press(screen.getByRole('checkbox', { name: 'I accept the Terms and Privacy Policy' }));

async function fillUpToPreferences(role: 'I have a place' | 'I’m looking') {
  await signIn();
  await enterDob(new Date(2000, 0, 1));
  await acceptTerms();
  await press('Continue');
  expect(screen).toHavePathname('/role');
  await choose(role);
  await press('Continue');
  await type('First name', 'Priya');
  await choose('Gender: Female');
  await press('Continue');
  await pick('State', 'Delhi');
  await pick('City', 'Delhi');
  await pick('Area', 'Saket');
  await press('Continue');
  expect(screen).toHavePathname('/preferences');
  await choose('Flatmate’s gender: Any');
  await pick('When do you usually sleep?', 'Early bird, and I’d like the same');
  await pick('How tidy do you like home?', 'Relaxed about mess');
  await pick('Smoking', 'I don’t smoke, prefer non-smokers');
  await pick('Drinking', 'I drink often');
  await pick('What’s on your plate?', 'Vegetarian, non-veg at home is OK');
  await pick('How do you feel about pets?', 'No pet, but I love them');
}

test('the welcome screen introduces the app', async () => {
  await renderRouter('./src/app');
  for (const text of [
    'Find a flat. Find your people.',
    'Match on habits',
    'Chat after a mutual like',
    'Your address stays private',
  ]) {
    expect(screen.getByText(text)).toBeTruthy();
  }
});

test('a wrong phone number or code does not sign in', async () => {
  await renderRouter('./src/app');
  await press('Continue with phone');
  await type('Mobile number', '12345');
  await press('Send code');
  expect(screen).toHavePathname('/phone');

  await type('Mobile number', '9876543210');
  await press('Send code');
  await type('6-digit code', '000000');
  await press('Verify');
  expect(screen.getByText('That code is not right. Check it and try again.')).toBeTruthy();
  expect(screen).toHavePathname('/verify');
});

test('someone under 18 cannot continue', async () => {
  await signIn();
  await enterDob(new Date(new Date().getFullYear() - 17, 0, 1));
  await acceptTerms();
  expect(screen.getByText('You need to be 18 or older to use Flat & Found.')).toBeTruthy();
  await press('Continue');
  expect(screen).toHavePathname('/age-terms');
});

test('a seeker skips photos and reaches Discover', async () => {
  await fillUpToPreferences('I’m looking');
  await press('Finish');

  expect(screen).toHavePathname('/discover');
  expect(getSavedProfile()).toMatchObject({
    role: 'seeker',
    name: 'Priya',
    state: 'Delhi',
    area: 'Saket',
    sleep: 'early_same',
    diet: 'veg_ok',
    placePhotos: [],
  });
});

test('a lister needs at least one photo before Discover', async () => {
  await fillUpToPreferences('I have a place');
  await press('Continue');
  expect(screen).toHavePathname('/photos');
  await press('Finish');
  expect(screen).toHavePathname('/photos');

  await press('Add photos');
  await press('Finish');

  expect(screen).toHavePathname('/discover');
  expect(getSavedProfile()).toMatchObject({
    role: 'lister',
    placePhotos: ['file:///room.jpg'],
  });
});
