import { defineMain } from '@storybook/react-vite/node'

export default defineMain({
  stories: [
    '../registry/**/*.stories.@(ts|tsx)',
    '../src/components/ui/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-vitest', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
})
