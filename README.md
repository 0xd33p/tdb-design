# Kit Registry

A shadcn registry organized with Component Driven layers: shadcn UI primitives,
reusable composite components and assembled page blocks.

## Structure

```text
src/components/ui/                 # shadcn UI primitives and preset wrappers
  presets/                         # official component styles per shadcn preset
registry/
  components/                      # reusable composite components
    app-sidebar/
    chart-area-interactive/
    data-table/
    issue-form/
    issue-metadata/
    nav-documents/
    nav-flat/
    nav-main/
    nav-projects/
    nav-secondary/
    nav-user/
    search-input/
    section-cards/
    site-header/
    sub-issue-editor/
    sub-issues-card/
    team-switcher/
  blocks/
    create-issue-dialog/           # dialog assembled from issue components
      create-issue-dialog.tsx
      add-link-dialog.tsx
      types.ts
      defaults.ts
      use-sub-issues.ts
    dashboard-01/                  # page assembled from components
      dashboard-01.tsx
      data.json
      schema.ts
      icons.tsx
      README.md
    sidebar-07/                    # page assembled from components
      sidebar-07.tsx
      data.json
      schema.ts
      icons.tsx
      README.md
registry.json                      # registry catalog
scripts/check-registry.ts          # layering and token checks
```

Each registry item owns its `registry.json`, source files and internal Storybook
story. Stories are never installed into consuming projects.

Page blocks keep their editable content in `data.json`, validated with zod in
`schema.ts` and mapped through `icons.tsx`. Interactive blocks such as
`create-issue-dialog` keep their typed defaults in `defaults.ts` and accept
overrides through component props instead.

## Storybook classification

Stories are grouped by layer and intended use:

```text
Shadcn UI > button > Default
Component > Application > Data Table > Default
Component > Application > Section Cards > Default
Block > Application > Dashboard > Dashboard 01
Block > Application > Sidebar > Sidebar 07
```

The Storybook toolbar also provides Mobile (390×844), Tablet (768×1024) and
Desktop (1440×900) viewport options alongside the light/dark mode and preset
selectors, with Responsive as the default.

The preset toolbar loads the official component style for each shadcn preset
from `src/components/ui/presets/<preset>` with Lucide icons and Inter for every
preset. `mira` is the default preset. The `luma`, `lyra`, `maia`, `mira`, `nova`,
`rhea` and `vega` presets share the default neutral tokens, while `sera` uses the
official taupe tokens. All presets share the `--success`, `--danger`, `--warning`
and `--info` tokens, exposed as Tailwind color utilities. The preset folders are
vendored shadcn output and only carry compatibility fixes for the repository
sidebar and single-value slider behavior. Registry components use semantic tokens
only and do not hardcode presets or colors.

## Install in another project

Install a reusable component:

```bash
npx shadcn@latest add 0xd33p/kit-registry/data-table
```

Install the dashboard page with its components and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/kit-registry/dashboard-01
```

Install the sidebar page with its components and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/kit-registry/sidebar-07
```

Install the create-issue dialog with its issue components and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/kit-registry/create-issue-dialog
```

Then render the installed block from your route:

```tsx
import { Dashboard01 } from "@/components/blocks/dashboard-01/dashboard-01"

export function DashboardRoute() {
  return <Dashboard01 />
}
```

Edit only `src/components/blocks/dashboard-01/data.json` or
`src/components/blocks/sidebar-07/data.json` to customize each page. Keep
`components/`, `schema.ts` and `icons.tsx` unchanged.

## Develop

```bash
bun install
bun run dev
bun run storybook
```

Verify changes:

```bash
bun run lint
bunx tsc --noEmit -p tsconfig.app.json
bun run check:registry
bun run check:presets
bun run build
bun run registry:build
npx storybook tools test run
```

`bun run registry:build` writes static JSON files to `public/r/` for hosting the
registry as a static endpoint.
