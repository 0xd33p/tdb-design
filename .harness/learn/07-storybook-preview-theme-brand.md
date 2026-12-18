# Storybook Preview Theme And Brand

## 1. Keep the shared theme tokens

All presets share the default neutral tokens in `src/index.css`, and the
semantic status tokens reference the shared palette:

```css
:root {
    --success: var(--green-5);
    --danger: var(--red-5);
    --danger-foreground: oklch(0.985 0 0);
    --warning: var(--yellow-5);
    --info: var(--cyan-5);
}
```

The installable taupe theme lives in `registry/themes/taupe/registry.json`, not
in a preset-specific selector in the app CSS.

## 2. Keep one official component style per preset

Each preset folder under `src/components/ui/presets/<preset>` contains the
official shadcn component output for that style, always generated with Lucide
icons and Inter. Component wrappers in `src/components/ui/*.tsx` proxy the active
preset through `src/components/ui/preset-runtime.ts`:

```tsx
import * as luma from './presets/luma/button'
import * as lyra from './presets/lyra/button'
import * as maia from './presets/maia/button'
import * as mira from './presets/mira/button'
import * as nova from './presets/nova/button'
import * as rhea from './presets/rhea/button'
import * as vega from './presets/vega/button'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, vega })

export const { Button, buttonVariants } = preset
```

## 3. Expose light/dark and preset toolbar controls

Load the app CSS and set the active preset before rendering each story:

```tsx
import addonA11y from '@storybook/addon-a11y'
import { definePreview } from '@storybook/react-vite'
import { presetNames, setActivePreset } from '../src/components/ui/preset-runtime'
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
        items: [...presetNames],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light', brand: 'rhea' },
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
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})

export default preview
```

## 4. Verify

```bash
bun run lint
bunx tsc --noEmit -p tsconfig.app.json
bun run check:registry
bun run check:presets
bun run build
npx storybook tools test run
```
