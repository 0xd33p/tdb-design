import addonA11y from '@storybook/addon-a11y'
import { definePreview } from '@storybook/react-vite'
import type { ViewportMap } from 'storybook/viewport'
import {
  defaultPreset,
  presetNames,
  setActivePreset,
} from '../src/components/ui/preset-runtime'
import '../src/index.css'

const viewportOptions: ViewportMap = {
  mobile: {
    name: 'Mobile',
    styles: { width: '390px', height: '844px' },
    type: 'mobile',
  },
  tablet: {
    name: 'Tablet',
    styles: { width: '768px', height: '1024px' },
    type: 'tablet',
  },
  desktop: {
    name: 'Desktop',
    styles: { width: '1440px', height: '900px' },
    type: 'desktop',
  },
}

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
        items: [...presetNames],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light', brand: defaultPreset },
  decorators: [
    (Story, { globals, parameters }) => {
      const root = document.documentElement
      root.classList.toggle('dark', globals.mode === 'dark')
      root.dataset.brand = globals.brand
      setActivePreset(globals.brand)
      const fullscreen = parameters.layout === 'fullscreen'
      return (
        <div
          key={globals.brand}
          className={
            fullscreen
              ? 'bg-background text-foreground min-h-screen'
              : 'bg-background text-foreground min-h-screen p-6'
          }
        >
          <Story />
        </div>
      )
    },
  ],
  parameters: {
    options: {
      storySort: {
        order: ['Shadcn UI', 'Component', 'Block'],
      },
    },
    viewport: {
      options: viewportOptions,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})

export default preview
