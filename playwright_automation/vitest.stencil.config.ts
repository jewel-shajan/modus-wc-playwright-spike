import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineVitestConfig } from '@stencil/vitest/config';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export default defineVitestConfig({
  stencilConfig: resolve(repoRoot, 'stencil.config.ts'),
  optimizeDeps: { include: ['axe-core'] },
  server: {
    fs: {
      allow: [repoRoot],
    },
  },
  test: {
    include: ['vitest/switch.stencil.spec.ts'],
    testTimeout: 60_000,
    reporters: ['default', 'junit'],
    outputFile: { junit: 'reports/stencil-vitest-results.xml' },
    browser: {
      enabled: true,
      provider: 'playwright',
      headless: true,
      instances: [{ browser: 'chromium' }],
    },
  },
});
