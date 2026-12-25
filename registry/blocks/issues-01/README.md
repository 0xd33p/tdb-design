# Issues 01

Edit only `data.json` to change the issues page content. The components, schema
and icons are fixed so the page keeps the design system tokens of the host
project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and
  actions
- `header`: page header title and right-side action button
- `issueList`: statuses, priorities, projects, labels, people, optional
  departments and issues grouped by status
- `issueList.issues[].detail`: detail page fields, including activity events,
  sub-issues and comments

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block.

`issues-01.tsx` composes the reusable `AppSidebar`, `SiteHeader`, `PageHeader`,
`ScrollArea`, `IssueFilterMenu`, `DisplayOptionsMenu`, `IssueList`, `IssueBoard`,
`IssueDetail` and `CreateIssueDialog` components installed as registry
dependencies through `WorkspaceLayout`. On tablet and desktop, the sidebar inset
fills the viewport with the site header above the bordered content frame and a
vertically scrolling content area, while boards keep their own horizontal
scrolling; on mobile the page scrolls normally. The sidebar footer and site
header both show the account menu from `user` and `userMenu`; the site header
also holds the breadcrumb, and the page header inside the frame keeps the page
title and `New issue` action. Its sidebar shares the workspace navigation of
Dashboard 01 and Project 01 with Issues active. `renderSiteHeader` lets a host
wrap the breadcrumb with its own site header, and `homeLabel` and `homeHref`
customize the `Workspace` breadcrumb link, defaulting to `Workspace` and
`#workspace`. `renderPage` receives `{ header, content }` so a host can wrap both
in its own page frame instead of the block's header and scroll area. `renderActivity` replaces the detail
activity section with host content, `onOpenAttachment(id)` enables image attachment
activity links and comment thumbnails, and `renderDetailActions` adds host actions
to the page header while a detail is open. The block has two pages: `Issue List` and
`Issue Detail`. On desktop, clicking the rail along the
sidebar's right edge toggles it open or collapsed. The `New issue` action opens
the create issue dialog with the default status. Clicking an issue title opens
the detail page; the `Issues` breadcrumb returns to the list.

On the list page, each status group's add button opens the dialog with that
status preselected, submitted issues are appended to the list, status groups
collapse from the chevron on each header, and `defaultCollapsedStatuses` lets the
host choose status groups that start collapsed; a group matching the active
single-status filter always starts expanded, and dropping an issue onto a
collapsed group still moves it to that status. Row checkboxes select multiple
issues with a floating selection bar to clear or delete them, and the search field
filters by issue key or title. On the toolbar right, outline filter and display
view buttons show icon and label on tablet and desktop and icon only on mobile.
The filter menu groups status, assignee, agent and
optional department filters, with searchable scrollable lists and keyboard
selection for assignee, agent and department; its Clear filters action clears
the status, assignee, department and search filters together. When
`issueList.departments` is provided, the create dialog and detail properties
also let the user choose or clear a department. The display options menu switches the same filtered issues
between the status list and a horizontal kanban board. Board columns share the status order with counts and add buttons,
cards show priority, key, title, labels, assignee and due date, drag between
columns or reorder within a column; board cards do not include selection checkboxes.

On the detail page, the title and description are editable, both the
description and the comment composer are WYSIWYG markdown editors, files can be
attached, and the activity feed renders a vertical timeline of status and
priority events followed by a comment thread card and composer, and toggles
subscription. Hovering a block in the issue description reveals a left drag
handle that moves blocks up or down, and hovering the left edge of a table body
row reveals a row handle that reorders the rows; on touch screens dragging
directly from the row edge reorders the row while the header row stays fixed.
The comment composer and sub-issue descriptions keep a fixed block order. Code
blocks recognize pasted Mermaid diagrams and let you switch between the code and
the rendered diagram from the hover toolbar, with diagram colors following the
active theme tokens. The
sub-issue section reuses the
`SubIssueEditor` card from the create dialog, so
creating a sub-issue exposes the same title, markdown description, metadata,
attachments, `Create more` switch and actions while hiding the sub-issue list
until the draft is added or canceled. The properties sidebar edits status,
priority, assignee, due date, labels, project and milestone. Issue and
sub-issue descriptions use the markdown editor, so drafts submitted from the
create dialog carry markdown in `description` while the editing surface stays
WYSIWYG. Comments carry markdown in `body` the same way. Type `/` for block
commands, select text for the floating formatting toolbar or right-click a
table for table actions. Do not edit those component files when customizing a
page.
