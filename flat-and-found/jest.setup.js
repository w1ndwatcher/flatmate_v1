// Reanimated 4.7.1's native start-up calls a function its Jest build doesn't have, which leaves
// its official mock (loaded by expo-router's test library) empty. Skip that start-up in tests.
jest.mock('react-native-reanimated/src/initializers.native', () => ({
  initializeReanimatedModule: () => {},
}));
