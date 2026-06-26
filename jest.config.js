/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: [
    '**/ts/**/*.test.ts'
  ],
  moduleFileExtensions: ['ts', 'js', 'json']
};
