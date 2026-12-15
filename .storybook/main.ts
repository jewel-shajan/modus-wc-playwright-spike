import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  stories: [
    '../src/stories/*.mdx',
    '../src/stories/frameworks/*.mdx',
    '../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-links',
    '@storybook/addon-themes',
    '@storybook/addon-docs',
  ],
  framework: {
    name: '@storybook/web-components-vite',
    options: { customElementsManifest: '../src/custom-elements.json' },
  },
  staticDirs: [
    { from: 'public', to: 'public' },
    { from: '../dist/modus-wc', to: 'modus-wc' },
    { from: '../dist/styles', to: 'dist/styles' },
    { from: '../dist/styles/assets/fonts', to: 'public/assets/fonts' },
  ],
  async viteFinal(config, { configType }) {
    const { mergeConfig } = await import('vite');

    // esbuild 0.28+ errors when downleveling destructuring for targets that
    // include Safari <14.1 (Storybook defaults include safari14). Tell esbuild
    // destructuring is supported — same workaround Vite/Angular adopted.
    // Cover both Vite build transpile and optimizeDeps (dev server).
    // See https://github.com/evanw/esbuild/issues/4436
    const esbuildCompat = {
      esbuild: {
        supported: {
          destructuring: true,
        },
      },
      optimizeDeps: {
        esbuildOptions: {
          supported: {
            destructuring: true,
          },
        },
      },
    };

    if (configType !== 'DEVELOPMENT') {
      return mergeConfig(config, esbuildCompat);
    }

    return mergeConfig(config, {
      ...esbuildCompat,
      server: {
        watch: {
          // Playwright writes reports here while tests run. Vite's watcher
          // crashes with EBUSY if it tries to follow those files on Windows.
          ignored: ['**/playwright_automation/**'],
        },
      },
      build: {
        // this is set to 'dist' by default which causes hot-reloading for stencil components to break
        // see: https://vitejs.dev/config/server-options.html#server-watch
        // setting it to anything other than dist fixes the issue
        outDir: 'dist-vite',
      },
    });
  },
  storySorts: [
    (a, b) => {
      // Get the full title paths
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();

      // Make "Documentation/Getting Started" appear first (what page we go to on load)
      if (aTitle === 'documentation/getting started') return -1;
      if (bTitle === 'documentation/getting started') return 1;

      // Then make Documentation section appear next
      if (
        aTitle.startsWith('documentation') &&
        !bTitle.startsWith('documentation')
      ) {
        return -1;
      }
      if (
        !aTitle.startsWith('documentation') &&
        bTitle.startsWith('documentation')
      ) {
        return 1;
      }

      // Special case for Forms section to ensure proper alphabetical ordering
      if (aTitle.includes('forms/') && bTitle.includes('forms/')) {
        return aTitle.localeCompare(bTitle);
      }

      // Default alphabetical sorting for everything else
      return aTitle.localeCompare(bTitle);
    },
  ],
};
export default config;
