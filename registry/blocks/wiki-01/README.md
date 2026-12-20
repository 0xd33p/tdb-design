# Wiki 01

Edit only `data.json` to change the wiki page content. The components, schema and
icons are fixed so the page keeps the design system tokens of the host project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and actions
- `header`: page header title and right-side `New page` action
- `wiki.people`: people shown as revision authors and the page creator
- `wiki.page`: page identity, type, scope, summary, markdown body, optional avoided terms, timestamps, pending state, permissions, sources, backlinks and revisions

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block.

`wiki-01.tsx` composes the reusable `AppSidebar`, `SiteHeader`, `PageHeader`,
`WorkspaceLayout`, `MarkdownEditor`, `PersonAvatar`, `Alert`, `Badge`, `Button`,
`Checkbox`, `Input`, `Separator` and `Textarea` components installed as registry
dependencies. On tablet and desktop, the sidebar inset fills the viewport with
the site header above the bordered content frame and a vertically scrolling
content area; on mobile the page scrolls normally. The sidebar footer and site
header both show the account menu from `user` and `userMenu`; the site header
also holds the `Workspace / Wiki / <page title>` breadcrumb, and the page header
inside the frame keeps the page title and `New page` action. Its sidebar shares
the workspace navigation of the other application blocks with Wiki active.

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
author, reason, relative time, status badge and conflict badge. When
`wiki.page.canUpdate` is false the editor is read-only and the revision form is
hidden. The block accepts `data`, `brandLogo`, `sidebar`, `headerActions`,
`notice`, `onCreatePage` and `onReviewPending`. Do not edit the component files
when customizing a page.
