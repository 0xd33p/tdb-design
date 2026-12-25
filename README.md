# TDB Design

A shadcn registry organized with Component Driven layers: shadcn UI primitives,
reusable composite components, assembled blocks and pages, and installable color
themes.

## Structure

```text
src/components/ui/                 # shadcn UI primitives and preset wrappers
  presets/                         # official component styles per shadcn preset
registry/
  components/                      # reusable composite components
    account-menu/                  # avatar menu shared by sidebar user and site header
    app-sidebar/
    attachment-grid/               # image thumbnail grid and file cards with optional actions
    chart-area-interactive/
    display-options-menu/          # List, Board and Timeline display layout dropdown
    issue-detail/                  # issue detail page with markdown description and comments, vertical activity timeline, sub-issue editor and properties sidebar
    issue-filter-menu/             # header filter dropdown for issues
    issue-form/
    issue-list/                    # collapsible status list with multi-select and kanban board with drag-and-drop
    issue-metadata/
    image-lightbox/                # full-screen image viewer with keyboard, swipe and focus return
    markdown-editor/               # WYSIWYG markdown editor with slash commands, drag handles and floating toolbar
    nav-documents/
    nav-flat/
    nav-main/
    nav-projects/
    nav-secondary/
    nav-user/
    page-header/                   # page title and right-side actions inside the content frame
    person-avatar/
    search-input/
    section-cards/
    selection-bar/                 # floating multi-select action bar
    site-header/                   # breadcrumb, sidebar trigger and account menu above the content frame
    sub-issue-editor/
    sub-issues-card/
    team-switcher/
    workspace-layout/              # viewport-locked sidebar inset layout with site header, framed page header and vertical content scroll
  blocks/                          # reusable blocks and assembled pages
    create-issue-dialog/           # dialog assembled from issue components
      create-issue-dialog.tsx
      add-link-dialog.tsx
      types.ts
      defaults.ts
      use-sub-issues.ts
    calendar-01/                   # company calendar with week, month, room board and entry dialogs
      calendar-01.tsx
      calendar-page.tsx
      calendar-toolbar.tsx
      calendar-filters.tsx
      calendar-filter-menu.tsx
      calendar-sidebar-card.tsx
      entry-form.tsx
      entry-form-footer.tsx
      entry-title-field.tsx
      entry-when-fields.tsx
      entry-option-fields.tsx
      entry-picker.tsx
      entry-dialog.tsx
      entry-detail-dialog.tsx
      views/
      data.json
      schema.ts
      icons.tsx
      README.md
    dashboard-01/                  # page assembled from components
      dashboard-01.tsx
      data.json
      schema.ts
      icons.tsx
      README.md
    data-table/                    # reusable data table block
      data-table.tsx
      schema.ts
    issues-01/                     # issues block with issue list and issue detail pages
      issues-01.tsx
      issue-list-page.tsx
      issue-detail-page.tsx
      use-issues-state.ts
      detail-state.ts
      data.json
      schema.ts
      icons.tsx
      README.md
    notification-01/               # notification inbox with mentions, comments and status updates
      notification-01.tsx
      notification-list-page.tsx
      notification-group.tsx
      notification-row.tsx
      data.json
      schema.ts
      icons.tsx
      README.md
    project-01/                    # projects block with project list, timeline, board and detail pages
      project-01.tsx
      project-list-page.tsx
      project-row.tsx
      timeline/
        timeline.tsx
        row.tsx
        grid.tsx
        range.ts
      project-detail-page.tsx
      project-properties.tsx
      project-milestones.tsx
      project-utils.ts
      data.json
      schema.ts
      icons.tsx
      README.md
    user-settings-dialog/         # personal settings dialog with account, general and token sections
      user-settings-dialog.tsx
      account-panel.tsx
      general-panel.tsx
      tokens-panel.tsx
      types.ts
      defaults.ts
      README.md
    wiki-01/                       # wiki page with inline editor, properties sidebar, history and revision compare
      wiki-01.tsx
      wiki-page.tsx
      wiki-editor.tsx
      wiki-properties.tsx
      wiki-history.tsx
      wiki-badges.tsx
      wiki-people.ts
      wiki-labels.ts
      use-wiki-page.ts
      compare/
        wiki-compare.tsx
        compare-toolbar.tsx
        compare-section.tsx
        compare-model.ts
        compare-types.ts
        block-diff.tsx
        text-diff.tsx
        diff-parts.tsx
        diff.ts
        markdown-body.ts
        sequence.ts
      data.json
      schema.ts
      icons.tsx
      README.md
  themes/
    taupe/                         # installable theme tokens
      registry.json
registry.json                      # registry catalog
foundation/                        # shared tokens, versions, aliases, Vite and TypeScript base
contracts/                         # pinned VCC Inside OpenAPI snapshot and refresh notes
scripts/check-contract.ts          # Task and Project contract checks
scripts/check-registry.ts          # layering and token checks
```

Each registry item owns its `registry.json`, source files and internal Storybook
story. Stories are never installed into consuming projects.

Page blocks keep their editable content in `data.json`, validated with zod in
`schema.ts` and mapped through `icons.tsx`. Interactive blocks such as
`create-issue-dialog` and `user-settings-dialog` keep their typed defaults in
`defaults.ts` and accept overrides through component props instead. The
`data-table` block exposes its columns, rows, labels and change callbacks through
props.

## API contract

`contracts/openapi.json` pins the VCC Inside OpenAPI used by the Task/Issue and
Project blocks. See [`contracts/README.md`](contracts/README.md) for the source
commit and refresh steps, [`contracts/task-api.md`](contracts/task-api.md),
[`contracts/task-issues-01.md`](contracts/task-issues-01.md),
[`contracts/project-api.md`](contracts/project-api.md) and
[`contracts/project-issues-01.md`](contracts/project-issues-01.md) for the Task
and Project API references, block field mappings, option values and sample
payloads, and run `bun run check:contract` to verify operations, schemas, options
and samples.

## Storybook classification

Stories are grouped by layer and intended use:

```text
Shadcn UI > button > Default
Component > Application > Section Cards > Default
Block > Application > Data Table > Default
Block > Application > Dashboard > Dashboard 01
Block > Application > Issues > Issue Detail
Block > Application > Issues > Issue List
Block > Application > Notification > Notification List
Block > Application > Projects > Project List
Block > Application > Projects > Project Detail
Block > Application > User Settings Dialog > Account
Block > Application > Wiki > Wiki page
Block > Application > Wiki > Pending review
Block > Application > Wiki > Glossary
Block > Application > Wiki > Conflict review
Block > Application > Wiki > Read only
Block > Application > Wiki > View mode
Block > Application > Wiki > Restore revision
Block > Application > Wiki > Compare applied revisions
Block > Application > Wiki > Compare pending change
Block > Application > Wiki > Compare glossary and properties
Block > Application > Wiki > Compare with no changes
Block > Application > Wiki > Open compare from history
```

The application blocks share the same workspace sidebar style: brand, search,
navigation links for Dashboard, Notification, My Issues and Views, plus a flat
Work group with Issues, Projects, Calendar and Wiki links, with the current page
active, and Settings, Get Help and Search in the secondary group, with the account menu from
`user` and `userMenu` in the sidebar footer. `AppSidebar` also accepts `nav` and
`footer` nodes for an app's existing navigation and footer, and each block
accepts `sidebar` and `headerActions` props to reuse that shell. Pass
`scroll={false}` to `WorkspaceLayout` when the consumer owns vertical scrolling.
The site header sits above the bordered content frame on the right of the
sidebar: it holds the sidebar trigger and breadcrumb on the left and the same
account menu from `user` and `userMenu` on the right. Inside the frame,
`PageHeader` keeps the page title on the left and the action button on the
right.
The Notification link carries an optional unread count badge; Notification 01
derives it from unread items and updates or hides it as notifications are read.
In Storybook, the Dashboard, Notification, Issues, Projects, Calendar and Wiki
sidebar links open the matching existing block stories so the pages can be
clicked back and forth with the same sidebar menu. The blocks share `WorkspaceLayout`, which
locks the sidebar inset to the viewport height on tablet and desktop with a
fixed site header, a fixed page header inside the frame and a vertically
scrolling content area; horizontal scrolling stays inside boards, timelines and
tables. On mobile the page scrolls normally.

The Storybook toolbar also provides Mobile (390×844), Tablet (768×1024) and
Desktop (1440×900) viewport options alongside the light/dark mode and preset
selectors, with Responsive as the default.

The preset toolbar loads the official component style for each shadcn preset
from `src/components/ui/presets/<preset>` with Lucide icons and Inter for every
preset. `mira` is the default preset. The `luma`, `lyra`, `maia`, `mira`, `nova`,
`rhea` and `vega` presets share the default neutral tokens. All presets share
the `--success`, `--danger`, `--danger-foreground`, `--warning` and `--info`
tokens, exposed as Tailwind color utilities. The preset folders are vendored
shadcn output and only carry compatibility fixes for the repository sidebar and
single-value slider behavior.
Registry components use semantic tokens only and do not hardcode presets or
colors.

## Themes

Themes are distributed as `registry:theme` items. Installing a theme writes its
light and dark tokens into the consuming project CSS and adds the matching
Tailwind color mappings, including `success`, `danger`, `danger-foreground`,
`warning` and `info`.

Install the taupe theme directly from the hosted registry:

```bash
npx shadcn@latest add https://0xd33p.github.io/tdb-design/r/taupe.json
```

Or register the hosted catalog in the consuming project's `components.json`:

```json
{
  "registries": {
    "@tdb": "https://0xd33p.github.io/tdb-design/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @tdb/taupe
```

## Install in another project

Install the data table block:

```bash
npx shadcn@latest add 0xd33p/tdb-design/data-table
```

Install the issue list component with list multi-select checkboxes and board
drag and drop between statuses:

```bash
npx shadcn@latest add 0xd33p/tdb-design/issue-list
```

Install the issues block with its issue list and issue detail pages, components,
create-issue dialog and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/tdb-design/issues-01
```

Install the projects block with its list, timeline and board views, project
detail page, components, create-project dialog and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/tdb-design/project-01
```

Install the notifications block with its grouped inbox, filters, search and
empty states:

```bash
npx shadcn@latest add 0xd33p/tdb-design/notification-01
```

Install the dashboard page with its components and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/tdb-design/dashboard-01
```

Install the create-issue dialog with its issue components and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/tdb-design/create-issue-dialog
```

Install the wiki page block with its inline markdown editor, revision form,
properties sidebar and shadcn UI dependencies:

```bash
npx shadcn@latest add 0xd33p/tdb-design/wiki-01
```

Install the markdown editor on its own:

```bash
npx shadcn@latest add 0xd33p/tdb-design/markdown-editor
```

`MarkdownEditor` parses markdown `value` content into a WYSIWYG surface, emits
markdown through `onChange`, and keeps markdown syntax out of the editing
surface. The issue detail page uses it for both the description and the comment
composer. Hover a block in the issue description to reveal its left drag handle,
then drag it to move the block up or down. Hover near the left edge of a table
body row to reveal its row drag handle and drag it to reorder the rows, or touch
and drag directly from the row edge on touch screens; the header row stays
fixed. Pass `dragHandle={false}` to hide the handles, as the comment composer
and sub-issue editor do. Paste a Mermaid diagram and the editor recognizes the
diagram type automatically, or label a code block `mermaid`; Mermaid blocks open
as rendered diagrams, the code button switches to the source and the diagram
button returns to the diagram. Hover a code block for its copy, diagram and
delete actions, which share the default button size, with diagram surfaces,
series and ink following the active theme tokens. Type `/` for block
commands, select text for the floating formatting toolbar, or right-click a
table for row, column, move, format, copy, select and delete actions. To replace
content after mount, pass a new React `key` or call `setMarkdown` through the
editor ref.

Then render the installed block from your route:

```tsx
import { Dashboard01 } from "@/components/blocks/dashboard-01/dashboard-01"

export function DashboardRoute() {
  return <Dashboard01 />
}
```

Edit only `src/components/blocks/issues-01/data.json`,
`src/components/blocks/project-01/data.json`,
`src/components/blocks/notification-01/data.json`,
`src/components/blocks/dashboard-01/data.json` or
`src/components/blocks/wiki-01/data.json` to customize each page. Keep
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
bun run check:foundation
bun run check:contract
bun run check:registry
bun run check:presets
bun run build
bun run registry:build
bun run check:consumer-install
bun run test-storybook
npx storybook tools test run
```

`bun run registry:build` writes static JSON files to `public/r/` for hosting the
registry as a static endpoint. It rewrites internal `@/registry/` imports to the
canonical consumer aliases and fails if any remain. `bun run
check:consumer-install` builds the registry and typechecks an offline consumer
fixture installed from those files. The GitHub Actions workflow deploys those
files to GitHub Pages under `https://0xd33p.github.io/tdb-design/r/`.

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
