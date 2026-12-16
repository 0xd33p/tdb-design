# Storybook Preview Theme And Brand

## 1. Add the official preset tokens

The shadcn presets share the default neutral tokens except `sera`, which uses
the official taupe tokens. Keep the base tokens in `src/index.css` and add the
`sera` overrides:

```css
[data-brand="sera"] {
    --background: oklch(1 0 0);
    --foreground: oklch(0.147 0.004 49.3);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.147 0.004 49.3);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.147 0.004 49.3);
    --primary: oklch(0.214 0.009 43.1);
    --primary-foreground: oklch(0.986 0.002 67.8);
    --secondary: oklch(0.96 0.002 17.2);
    --secondary-foreground: oklch(0.214 0.009 43.1);
    --muted: oklch(0.96 0.002 17.2);
    --muted-foreground: oklch(0.547 0.021 43.1);
    --accent: oklch(0.96 0.002 17.2);
    --accent-foreground: oklch(0.214 0.009 43.1);
    --destructive: oklch(0.577 0.245 27.325);
    --border: oklch(0.922 0.005 34.3);
    --input: oklch(0.922 0.005 34.3);
    --ring: oklch(0.714 0.014 41.2);
    --chart-1: oklch(0.868 0.007 39.5);
    --chart-2: oklch(0.547 0.021 43.1);
    --chart-3: oklch(0.438 0.017 39.3);
    --chart-4: oklch(0.367 0.016 35.7);
    --chart-5: oklch(0.268 0.011 36.5);
    --radius: 0.625rem;
    --sidebar: oklch(0.986 0.002 67.8);
    --sidebar-foreground: oklch(0.147 0.004 49.3);
    --sidebar-primary: oklch(0.214 0.009 43.1);
    --sidebar-primary-foreground: oklch(0.986 0.002 67.8);
    --sidebar-accent: oklch(0.96 0.002 17.2);
    --sidebar-accent-foreground: oklch(0.214 0.009 43.1);
    --sidebar-border: oklch(0.922 0.005 34.3);
    --sidebar-ring: oklch(0.714 0.014 41.2);
}

.dark[data-brand="sera"] {
    --background: oklch(0.147 0.004 49.3);
    --foreground: oklch(0.986 0.002 67.8);
    --card: oklch(0.214 0.009 43.1);
    --card-foreground: oklch(0.986 0.002 67.8);
    --popover: oklch(0.214 0.009 43.1);
    --popover-foreground: oklch(0.986 0.002 67.8);
    --primary: oklch(0.922 0.005 34.3);
    --primary-foreground: oklch(0.214 0.009 43.1);
    --secondary: oklch(0.268 0.011 36.5);
    --secondary-foreground: oklch(0.986 0.002 67.8);
    --muted: oklch(0.268 0.011 36.5);
    --muted-foreground: oklch(0.714 0.014 41.2);
    --accent: oklch(0.268 0.011 36.5);
    --accent-foreground: oklch(0.986 0.002 67.8);
    --destructive: oklch(0.704 0.191 22.216);
    --border: oklch(1 0 0 / 10%);
    --input: oklch(1 0 0 / 15%);
    --ring: oklch(0.547 0.021 43.1);
    --chart-1: oklch(0.868 0.007 39.5);
    --chart-2: oklch(0.547 0.021 43.1);
    --chart-3: oklch(0.438 0.017 39.3);
    --chart-4: oklch(0.367 0.016 35.7);
    --chart-5: oklch(0.268 0.011 36.5);
    --sidebar: oklch(0.214 0.009 43.1);
    --sidebar-foreground: oklch(0.986 0.002 67.8);
    --sidebar-primary: oklch(0.488 0.243 264.376);
    --sidebar-primary-foreground: oklch(0.986 0.002 67.8);
    --sidebar-accent: oklch(0.268 0.011 36.5);
    --sidebar-accent-foreground: oklch(0.986 0.002 67.8);
    --sidebar-border: oklch(1 0 0 / 10%);
    --sidebar-ring: oklch(0.547 0.021 43.1);
}
```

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
import * as sera from './presets/sera/button'
import * as vega from './presets/vega/button'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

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
