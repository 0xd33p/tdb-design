import addonA11y from '@storybook/addon-a11y'
import { definePreview } from '@storybook/react-vite'
import '../src/index.css'

const preview = definePreview({
  addons: [addonA11y()],
  globalTypes: {
    mode: {
      description: 'Light / Dark',
      toolbar: { icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
    brand: {
      description: 'Shadcn preset',
      toolbar: {
        icon: 'paintbrush',
        items: ['luma', 'lyra', 'maia', 'mira', 'nova', 'rhea', 'sera', 'vega'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light', brand: 'rhea' },
  decorators: [
    (Story, { globals }) => {
      const root = document.documentElement
      root.classList.toggle('dark', globals.mode === 'dark')
      root.dataset.brand = globals.brand
      return (
        <div className="bg-background text-foreground min-h-screen p-6">
          <Story />
        </div>
      )
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})

export default preview
