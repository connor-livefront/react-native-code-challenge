module.exports = {
  // Use jest-expo preset which includes React Native and Expo-specific configurations
  preset: 'jest-expo',
  // Setup file to run after Jest environment is set up (mocks, global test utilities)
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  // Patterns to find test files - looks for files in __tests__ folders or with .test/.spec extensions
  testMatch: ['**/__tests__/**/*.(ts|tsx|js)', '**/*.(test|spec).(ts|tsx|js)'],
  // File extensions Jest should process
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  // Node modules that should be transformed by Babel (React Native modules need transformation)
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?react-native|@react-native|@expo|expo|@unimodules|unimodules|sentry-expo|native-base|react-clone-referenced-element|@react-navigation.*|expo-router)',
  ],
  moduleNameMapper: {
    '^@features/(.*)$': '<rootDir>/src/features/$1',
    '^@shared/(.*)$':   '<rootDir>/src/shared/$1',
    '^@app/(.*)$':      '<rootDir>/src/app/$1',
  },
};
