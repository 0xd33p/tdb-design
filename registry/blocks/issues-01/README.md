# Issues 01

Edit only `data.json` to change the issues page content. The components, schema
and icons are fixed so the page keeps the design system tokens of the host
project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and account menu
- `navMain`, `navSecondary`: sidebar navigation and actions
- `header`: page header title
- `issueList`: statuses, priorities, labels, people and issues grouped by status

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block.

`issues-01.tsx` composes the reusable `AppSidebar`, `SiteHeader` and `IssueList`
components installed as registry dependencies. Do not edit those component files
when customizing a page.
