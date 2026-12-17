import { defineMain } from '@storybook/react-vite/node'

export default defineMain({
  stories: [
    '../registry/**/*.stories.@(ts|tsx)',
    {
      directory: '../src/components/ui',
      files: '*.stories.@(ts|tsx)',
      titlePrefix: 'Shadcn UI',
    },
  ],
  addons: ['@storybook/addon-vitest', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  viteFinal: async (config) => {
    config.optimizeDeps = {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include ?? []),
        '@tiptap/pm/state',
        '@tiptap/pm/tables',
      ],
    }
    return config
  },
})
