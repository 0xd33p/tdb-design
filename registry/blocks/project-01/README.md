# Project 01

Edit only `data.json` to change the projects page content. The components, schema
and icons are fixed so the page keeps the design system tokens of the host
project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and
  actions
- `header`: page header title and right-side action button
- `projectList.projectStatuses`, `projectList.healthOptions`: project lifecycle and
  health options
- `projectList.issueStatuses`, `projectList.priorities`, `projectList.labelOptions`,
  `projectList.people`: metadata for issues linked to projects
- `projectList.projects`: project summary, status, priority, health, lead,
  members, start and target dates, labels, dependencies, markdown description,
  milestones, linked issues, activity events and comments

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block. Project icons use the shared `ProjectIcon` cube
from issue metadata across the list, detail page, create dialog and dependency
menu.

`project-01.tsx` composes the reusable `AppSidebar`, `SiteHeader`, `PageHeader`,
`ScrollArea`, `IssueList`, `DisplayOptionsMenu`, `CreateIssueDialog`,
`IssueDetailActivity` and `MarkdownEditor` components installed as registry
dependencies through `WorkspaceLayout`. On tablet and desktop, the sidebar inset
fills the viewport with the site header above the bordered content frame and a
vertically scrolling content area, while boards and the timeline keep their own
horizontal scrolling; on mobile the page scrolls normally. The sidebar footer and site
header both show the account menu from `user` and `userMenu`; the site header
also holds the breadcrumb, and the page header inside the frame keeps the page
title and action. Its sidebar shares the workspace navigation of Dashboard 01
and Issues 01 with Projects active. `renderSiteHeader` lets a host wrap the
breadcrumb with its own site header, and `homeLabel` and `homeHref` customize the
`Workspace` breadcrumb link, defaulting to `Workspace` and `#workspace`.
`renderPage` receives `{ header, content }` so a host can wrap both in its own
page frame instead of the block's header and scroll area. The block has two pages: `Project List` and `Project Detail`. On desktop, clicking the rail along the sidebar's right edge
toggles it open or collapsed.

The list mirrors `IssueList`: every visible lifecycle status renders a group
with a collapse chevron, status icon, count and per-group add button; rows show
the health icon, project icon, name, labels, progress, lead avatar and target
date. Rows drag between statuses or reorder within a status, checkboxes select
multiple projects with the floating selection bar to clear or delete them, and
the search field filters by project name or summary. On the toolbar right,
outline filter and display view buttons show icon and label on tablet and
desktop and icon only on mobile. The filter menu groups status, lead and health
filters, and its Clear filters action clears the status, lead,
health and search filters together. The display options menu switches the same
filtered projects between the status list, a Gantt timeline and a horizontal kanban
board. The timeline plots months across the top with a today marker when in
range, draws project bars from start to target dates with progress fill and
milestone markers, falls back to the earliest milestone or target date when
start date is missing, and opens the project detail page from the name or bar.
Projects without any dates read `No dates`, and a timeline with no matching
projects reads `No projects`. The timeline has no selection checkboxes. Board
columns share the status order with counts and add buttons, cards show health
icon, project icon, name, summary, labels, progress, linked issue count, lead
and target date, drag between columns or reorder within a column; board cards
do not include selection checkboxes. Empty groups and columns read `No
projects`. Each group's add button opens the create dialog with that status
preselected. The `New project` action in the header opens the dialog with the
default status. The page accepts `onProjectsChange`,
`onStatusChange`, `onSelectionChange`, `onDeleteProjects` and `onProjectOpen`
callbacks.

The dialog edits the name, summary, status, priority, health, lead, members,
start and target dates, labels, dependencies, markdown description and
milestones. It reuses the issue editor conventions: hidden header for
accessibility, inline borderless title and summary fields, property pills and a
footer action.
Markdown editors inside the dialog and the inline milestone editor do not
render drag handles. The `+ Add` action in the Milestones section opens the
Create milestone editor inline inside the project dialog, following the
sub-issue editor pattern, to add a milestone name and optional description to
the project draft. Creating a project adds it to the list and opens its detail
page. The `Projects` breadcrumb returns to the list.

On the detail page, the name and markdown description are editable and the
description editor renders block drag handles. Progress and milestone
completion are calculated from the linked issues, excluding canceled issues
from the total. The properties sidebar edits status, priority, health, lead,
members, start and target dates, labels and dependencies. The issues list
supports status groups, drag and drop between statuses, multi-select and adding
issues through the shared create issue dialog. The activity section shows
project events and comments, with a markdown comment composer and subscription
toggle. Do not edit those component files when customizing a page.
