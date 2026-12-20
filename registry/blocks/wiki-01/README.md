# Wiki 01

Edit only `data.json` to change the wiki page content. The components, schema and
icons are fixed so the page keeps the design system tokens of the host project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and actions
- `header`: page header title and right-side `New page` action
- `wiki.people`: people shown as revision authors and the page creator
- `wiki.page`: page identity, type, scope, summary, markdown body, optional avoided terms, timestamps, pending state, permissions, sources, backlinks and revisions
- `wiki.page.revisions`: status, author, relative time, reason, optional conflict flag and `snapshot` (`title`, `type`, `summary`, `scope`, `body`, optional `avoidTerms`) used by the revision compare screen

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block.

`wiki-01.tsx` composes the reusable `AppSidebar`, `SiteHeader`, `PageHeader`,
`WorkspaceLayout`, `MarkdownEditor`, `PersonAvatar`, `Alert`, `Badge`, `Button`,
`Checkbox`, `Input`, `Separator` and `Textarea` components installed as registry
dependencies, plus the `Collapsible`, `Select` and `ToggleGroup` primitives used
by the compare screen. On tablet and desktop, the sidebar inset fills the viewport
with the site header above the bordered content frame and a vertically scrolling
content area; on mobile the page scrolls normally. The sidebar footer and site
header both show the account menu from `user` and `userMenu`; the site header
also holds the `Workspace / Wiki / <page title>` breadcrumb, and the page header
inside the frame keeps the page title and `New page` action. On the compare view
the breadcrumb ends with `Compare revisions`, omitting the page title crumb on
mobile so the header stays on one line. Its sidebar shares the workspace
navigation of the other application blocks with Wiki active.

The wiki page uses the same inline view-edit layout as the issue detail page: a
borderless title input, a borderless summary input and a WYSIWYG markdown body
editor on the left, with a properties sidebar on the right. The properties
sidebar shows the page type, scope, pending state, updated time, creator, slug,
optional health issue count, cited sources with source kind badges and backlinks
that link to the page. Below the editor, the revision form requires a reason and
adds an applied revision; checking `Mark as a conflict` keeps the approved
content on the page, adds a pending revision and shows the waiting-for-review
banner with a Review action. A pending page shows the banner above the approved
title and content. Glossary pages show their `Terms to avoid` badges above the
revision form. The history section lists revisions as a vertical timeline with
author, reason, relative time, status badge, conflict badge and a `Changes`
action. Applied revisions show a restore action when `onRestoreRevision` is
provided and the page can be updated. Its header has a `Compare` button.
`Changes` compares the selected revision with the one before it; `Compare` opens
the default pair: the pending revision against the approved page when one is
waiting, otherwise the two latest applied revisions. When
`wiki.page.canUpdate` is false the editor is read-only and the revision form and
restore action are hidden.

Pass `defaultEditing={false}` to open a page in view mode: the borderless title
and summary render as text and the body is rendered through `renderBody` (or a
read-only markdown editor when no renderer is supplied), with an `Edit page`
button that switches to the inline editor. Cancel resets the draft and returns
to view mode; a successful save returns to view mode and clears the reason and
conflict flag. `onSaveRevision` receives the trimmed title, summary, body, reason
and conflict flag and returns `boolean` or `Promise<boolean>`; returning `false`
keeps the draft and reason in the editor. Without the callback the block updates
its local demo state. Pass `onOpenPage` and `onOpenSource` to handle clicks on
backlinks and source links without leaving the app.

The block accepts `labels` (`WikiLabels` from `wiki-labels.ts`) to translate all
badges, buttons, placeholders, properties, history and compare copy; the default
is English. `renderSiteHeader` lets a host wrap the breadcrumb with its own site
header, and `homeLabel`, `homeHref`, `wikiHref` and `onOpenWiki` drive the
breadcrumb links `Workspace` and `Wiki`. `renderPage` receives `{ header, content }`
so a host can wrap both in its own page frame instead of the block's header and
scroll area.

The compare view lives under `compare/`. It compares the content snapshots of
the base and selected revision, keeping metadata, slug, derived sources and
backlinks out of the diff. The toolbar has `Base` and `Compare` selects with
their author, time, reason and status, a `Swap` button that is disabled for the
`Created version` base, and a hidden-on-mobile `Split` / `Unified` toggle. Desktop
defaults to Split and mobile to Unified. The overview shows changed section chips
with addition and removal counts plus a line naming unchanged sections. Sections
are Title, Summary, Body, Properties and, for glossary pages, Terms to avoid.
Text fields use word-level highlights. The Body is parsed into headings,
paragraphs, list items, quotes and code blocks, diffed as blocks with word-level
highlights inside modified blocks, and grouped around changes with two blocks of
context and a button to expand or collapse unchanged blocks; the nearest heading
stays visible. Property badges show removed and added values; avoided terms show
added and removed chips. Added and removed rows use tinted backgrounds, `+`/`−`
signs and semantic `del`/`ins` elements, without line-through on prose. A pending
selected revision shows the waiting-for-review alert with a Review action, and
the screen itself stays read-only. Revisions with identical content show a
`No content changes` state. When `defaultView` is `"compare"` the block opens the
compare view directly. The block accepts `data`, `defaultView`, `defaultEditing`,
`labels`, `brandLogo`, `sidebar`, `headerActions`, `notice`, `renderSiteHeader`,
`renderPage`, `renderBody`, `homeLabel`, `homeHref`, `wikiHref`, `onCreatePage`,
`onSaveRevision`, `onRestoreRevision`, `onReviewPending`, `onOpenPage`,
`onOpenSource` and `onOpenWiki`. Do not edit the component files when
customizing a page.
