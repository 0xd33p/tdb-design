# Storybook Main Config

Configure Storybook to load stories from the registry and register the installed addons:

```ts
import { defineMain } from '@storybook/react-vite/node'

export default defineMain({
  stories: ['../registry/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-vitest', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
})
```

Verify the configuration:

```bash
bun run lint
bun run build-storybook
```
