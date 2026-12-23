import { defineConfig } from 'vitest/config';

// Needs the Firestore emulator, so it stays out of the default suite. Run with `npm run rules:test`.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/firestore.rules.test.ts'],
  },
});
