import { renderRouter, screen } from 'expo-router/testing-library';

test('the app opens on the Discover tab', async () => {
  await renderRouter('./src/app');

  expect(screen).toHavePathname('/discover');
  expect(screen.getByText('No profiles yet')).toBeTruthy();
});
