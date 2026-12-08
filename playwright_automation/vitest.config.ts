import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vitest/config';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export default defineConfig({
  resolve: {
    alias: {
      '@repo': repoRoot,
    },
  },
  test: {
    include: ['vitest/**/*.spec.ts'],
    environment: 'jsdom',
    setupFiles: ['vitest/stencil-setup.ts'],
    testTimeout: 60_000,
    reporters: ['default', 'junit'],
    outputFile: { junit: 'reports/vitest-results.xml' },
  },
});