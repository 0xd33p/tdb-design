# Dashboard 01

Edit only `data.json` to change the dashboard content. The components, schema and
icons are fixed so the page keeps the design system tokens of the host project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and
  actions
- `header`: page header title and right-side action button
- `cards`: summary cards
- `chart`: chart title, series, ranges and data points
- `table`: columns, rows, views, actions, labels and detail drawer

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates the
page without editing the block.

`dashboard-01.tsx` composes the reusable components and blocks installed as
registry dependencies. It uses `WorkspaceLayout` so the sidebar inset fills the
viewport on tablet and desktop, the sidebar footer and site header both show the
account menu from `user` and `userMenu`, and the site header with the breadcrumb
stays above the bordered content frame. The page header keeps the page title
and action inside the frame, and the content scrolls vertically inside a
`ScrollArea`; horizontal scrolling stays inside the table. On mobile the page
scrolls normally. Its sidebar uses the shared workspace navigation from the
Issues 01 and Project 01 blocks with Dashboard active. On desktop, clicking the
rail along the sidebar's right edge toggles it open or collapsed. `renderPage`
receives `{ header, content }` so a host can wrap both in its own page frame
instead of the block's header and scroll area. Do not edit those files when
customizing a page.
