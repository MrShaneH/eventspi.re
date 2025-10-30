module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testEnvironment: 'jest-environment-jsdom',
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    '^.+\\.(ts|js|html|mjs)$': ['ts-jest', { tsconfig: 'tsconfig.spec.json', useESM: true }]
  },
  // Allow transforming Angular packages and other ESM packages that ship modern code
  transformIgnorePatterns: ['node_modules/(?!(@angular|@ngrx|jest-preset-angular|primeng|@ngrx|rxjs)/)'],
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.spec.json',
      diagnostics: false,
      useESM: true
    }
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};
