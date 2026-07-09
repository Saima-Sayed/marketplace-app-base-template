/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  globals: {
    'ts-jest': { tsconfig: '<rootDir>/tsconfig.jest.json' },
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/ui/src/test/mocks/styleMock.ts',
  },
  coverageThreshold: {
    global: { branches: 90, functions: 90, lines: 90, statements: 90 },
  },
  // Scoped to what carries logic — locations, their utils/hooks, and services. Shared
  // non-location UI and pure data folders (components/, common/constants/, common/locale/,
  // common/types/) are intentionally excluded; see marketplace-app-test-generator's SKILL.md.
  collectCoverageFrom: [
    'ui/src/containers/**/*.{ts,tsx}',
    'ui/src/common/utils/**/*.{ts,tsx}',
    'ui/src/common/hooks/**/*.{ts,tsx}',
    'ui/src/services/**/*.{ts,tsx}',
    '!ui/src/**/*.d.ts',
    '!ui/src/**/index.tsx',
  ],
};
