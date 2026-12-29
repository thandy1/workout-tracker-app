import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Lets tests use the @src alias from tsconfig.json
  resolve: { tsconfigPaths: true },
  test: { include: ['tests/**/*.test.ts'] },
});
