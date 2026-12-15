import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { themes } from 'storybook/theming';
import type { Preview } from '@storybook/web-components-vite';
import { createElement } from 'react';
import { defineCustomElements } from '../dist/loader';
import a11yConfig from './a11yConfig';
import '../src/styles/modus-icons.css';
import '../src/styles/modus-icons-2.css';

defineCustomElements();

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    a11y: a11yConfig,
    // To handle Tailwind dark mode if needed
    backgrounds: { disabled: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: {
      // Sets the background color of the autodocs page to match the theme.
      // This needs to be updated if any additional dark themes are added.
      container: (props: any) => {
        const el = document.querySelector('html');
        const theme =
          props?.context.store.userGlobals.globals.theme ===
            'modus-classic-dark' ||
          props?.context.store.userGlobals.globals.theme ===
            'modus-modern-dark' ||
          props?.context.store.userGlobals.globals.theme === 'connect-dark'
            ? themes.dark
            : themes.light;
        el!.dataset['theme'] = props?.context.store.userGlobals.globals.theme;
        const newProps = { ...props, theme };
        return createElement(DocsContainer, newProps);
      },
      controls: { sort: 'requiredFirst' },
    },
    layout: 'centered',
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
        'modus-modern-light': 'modus-modern-light',
        'modus-modern-dark': 'modus-modern-dark',
        'modus-classic-light': 'modus-classic-light',
        'modus-classic-dark': 'modus-classic-dark',
        'connect-light': 'connect-light',
        'connect-dark': 'connect-dark',
      },
      defaultTheme: 'modus-modern-light',
      attributeName: 'data-theme',
    }),
  ],
};

export default preview;
