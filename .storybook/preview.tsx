import type { MouseEvent } from 'react'
import addonA11y from '@storybook/addon-a11y'
import { definePreview } from '@storybook/react-vite'
import type { ViewportMap } from 'storybook/viewport'
import {
  defaultPreset,
  presetNames,
  setActivePreset,
} from '../src/components/ui/preset-runtime'
import '../src/index.css'

const workspaceStoryByHref: Record<string, string> = {
  '#dashboard': 'block-application-dashboard--dashboard-01-page',
  '#notification': 'block-application-notification--notification-list',
  '#issues': 'block-application-issues--issue-list',
  '#projects': 'block-application-projects--project-list',
  '#calendar': 'block-application-calendar--week-view',
  '#wiki': 'block-application-wiki--wiki-page',
}

function navigateWorkspace(event: MouseEvent<HTMLDivElement>) {
  const target = event.target
  if (!(target instanceof Element)) {
    return
  }
  const link = target.closest('[data-slot="sidebar"] a')
  if (!(link instanceof HTMLAnchorElement)) {
    return
  }
  const storyId = workspaceStoryByHref[link.getAttribute('href') ?? '']
  if (!storyId) {
    return
  }
  event.preventDefault()
  const topWindow = window.top
  if (!topWindow) {
    return
  }
  try {
    const url = new URL(topWindow.location.href)
    url.searchParams.set('path', `/story/${storyId}`)
    topWindow.location.assign(url.toString())
  } catch {
    window.location.assign(`?path=/story/${storyId}`)
  }
}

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
          onClickCapture={navigateWorkspace}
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
