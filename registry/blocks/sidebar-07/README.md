# Sidebar 07

Edit only `data.json` to change the sidebar page content. The components, schema
and icons are fixed so the page keeps the design system tokens of the host
project.

`data.json` contains:

- `teams`: team switcher names, plans and logos
- `navMain`: primary navigation label, collapsible groups and links
- `projects`: project list label, items and action menu
- `user`, `userMenu`: account identity and menu items
- `header`: breadcrumb labels and link

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates
the page without editing the block.

`sidebar-07.tsx` composes the reusable `AppSidebar`, `TeamSwitcher`,
`NavProjects` and `SiteHeader` components installed as registry dependencies. Do
not edit those component files when customizing a page.
