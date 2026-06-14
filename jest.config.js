module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(?:@react-native|react-native|@react-native-community|@react-navigation|react-native-screens|react-native-safe-area-context|@d11/react-native-fast-image|react-native-mmkv|react-native-nitro-modules|@faker-js/faker|@reduxjs/toolkit|immer|redux|redux-thunk|reselect|redux-persist)/)',
  ],
};
