# Project 01

Edit only `data.json` to change the projects page content. The components, schema
and icons are fixed so the page keeps the design system tokens of the host
project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and account menu
- `navMain`, `navSecondary`: sidebar navigation and actions
- `header`: page header title
- `projectList.projectStatuses`, `projectList.healthOptions`: project lifecycle and
  health options
- `projectList.issueStatuses`, `projectList.priorities`, `projectList.labelOptions`,
  `projectList.people`: metadata for issues linked to projects
- `projectList.projects`: project summary, status, priority, health, lead, target
  date, markdown description, milestones, linked issues, activity events and
  comments

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block.

`project-01.tsx` composes the reusable `AppSidebar`, `SiteHeader`, `IssueList`,
`CreateIssueDialog`, `IssueDetailActivity` and `MarkdownEditor` components
installed as registry dependencies. The block has two pages: `Project List` and
`Project Detail`. On desktop, clicking the rail along the sidebar's right edge
toggles it open or collapsed. The list groups projects by lifecycle status,
filters by status, shows progress, health, lead and target date, and opens the
detail page from a project row.

The `New project` action in the sidebar and the list toolbar opens a dialog for
name, summary, status and lead. Creating a project adds it to the list and opens
its detail page. The `Projects` breadcrumb returns to the list.

On the detail page, the name and markdown description are editable. Progress and
milestone completion are calculated from the linked issues, excluding canceled
issues from the total. The properties sidebar edits status, priority, health,
lead and target date. The issues list supports status groups, drag and drop
between statuses, multi-select and adding issues through the shared create issue
dialog. The activity section shows project events and comments, with a markdown
comment composer and subscription toggle. Do not edit those component files when
customizing a page.
