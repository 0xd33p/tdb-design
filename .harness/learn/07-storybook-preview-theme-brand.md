# Storybook Preview Theme And Brand

Add shadcn preset token overrides to `src/index.css`:

```css
[data-brand="luma"] {
  --primary: oklch(0.68 0.19 70);
  --radius: 1rem;
}

[data-brand="lyra"] {
  --primary: oklch(0.55 0.18 260);
  --radius: 0.25rem;
}

[data-brand="maia"] {
  --primary: oklch(0.63 0.17 145);
  --radius: 1.25rem;
}

[data-brand="mira"] {
  --primary: oklch(0.6 0.2 330);
  --radius: 0.375rem;
}

[data-brand="nova"] {
  --primary: oklch(0.6 0.19 200);
  --radius: 0.5rem;
}

[data-brand="rhea"] {
  --primary: oklch(0.205 0 0);
  --radius: 0.625rem;
}

[data-brand="sera"] {
  --primary: oklch(0.55 0.12 55);
  --radius: 0.875rem;
}

[data-brand="vega"] {
  --primary: oklch(0.58 0.2 25);
  --radius: 0.75rem;
}

.dark[data-brand="luma"] {
  --primary: oklch(0.78 0.16 70);
}

.dark[data-brand="lyra"] {
  --primary: oklch(0.72 0.16 260);
}

.dark[data-brand="maia"] {
  --primary: oklch(0.75 0.15 145);
}

.dark[data-brand="mira"] {
  --primary: oklch(0.75 0.17 330);
}

.dark[data-brand="nova"] {
  --primary: oklch(0.75 0.15 200);
}

.dark[data-brand="rhea"] {
  --primary: oklch(0.922 0 0);
}

.dark[data-brand="sera"] {
  --primary: oklch(0.75 0.11 55);
}

.dark[data-brand="vega"] {
  --primary: oklch(0.75 0.17 25);
}
```

Configure `.storybook/preview.tsx` to load the app CSS and expose light/dark and shadcn preset toolbar controls:

```tsx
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
```

Verify the configuration:

```bash
bun run lint
bun run build-storybook
```
