export default {
  testEnvironment: 'node',
  transform: {},
  testMatch: ['**/__tests__/**/*.test.ts', '**/__tests__/**/*.test.js'],
  moduleFileExtensions: ['js', 'ts'],
  collectCoverageFrom: [
    'server/**/*.ts',
    'server/**/*.js',
    '!server/**/*.d.ts',
  ],
};
