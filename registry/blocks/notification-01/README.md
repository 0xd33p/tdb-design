# Notification 01

Edit only `data.json` to change the notification page content. The components,
schema and icons are fixed so the page keeps the design system tokens of the
host project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and
  actions
- `header`: page header title and the right-side `Mark all read` action
- `notifications.people`: people shown as notification actors
- `notifications.filters`: filter select options for all notifications,
  mentions, comments, assignments, status changes and general notices
- `notifications.groups`: date groups with labels and icons
- `notifications.items`: notifications with a type, actor, date group, unread
  state, optional issue reference (`key` may be omitted) and either a comment,
  a status transition or, for `notice` items, a `title` and optional `body`
- `notifications.labels`: unread filter, empty inbox and empty filter copy,
  row action labels, someone label, read/unread and expand/collapse templates
  using `{{name}}` or `{{label}}`, and search/filter labels and placeholders

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates
the page without editing the block.

`notification-01.tsx` composes the reusable `AppSidebar`, `SiteHeader`,
`PageHeader`, `WorkspaceLayout`, `PersonAvatar`, `SearchInput`, `Select`,
`Button` and `Empty` components installed as registry dependencies. On tablet
and desktop, the sidebar inset fills the viewport with the site header above the
bordered content frame and a vertically scrolling content area; on mobile the
page scrolls normally. The sidebar footer and site header both show the account
menu from `user` and `userMenu`; the site header also holds the breadcrumb, and
the page header inside the frame keeps the page title and `Mark all read`
action. `renderSiteHeader` lets a host wrap the breadcrumb with its own site
header, and `homeLabel` and `homeHref` customize the `Workspace` breadcrumb link,
defaulting to `Workspace` and `#workspace`. `renderPage` receives
`{ header, content }` so a host can wrap both in its own page frame instead of
the block's header and scroll area. Its sidebar
shares the workspace navigation of Dashboard 01, Issues 01
and Project 01 with Notification active, and the `Notification` link in the
other blocks opens this page. The Notification sidebar link shows a numeric
badge for the unread count while unread items remain, updating as notifications
are read and disappearing when the count reaches zero.

The toolbar pairs the notification type select with a search field that matches
actor names, issue keys, issue titles, comment text and status names. The
`Unread only` toggle beside it filters the list and shows the remaining unread
count. Notifications are grouped into collapsible date sections with counts.
Rows show an unread marker, actor avatar with a type badge, action sentence,
linked issue reference, timestamp and an accessible read/unread toggle. Mention
and comment rows include the comment excerpt with the current user's `@name`
highlighted. The header action marks every notification as read and disables
when no unread items remain. Clearing filters resets the select, the unread
toggle, the search field and any collapsed empty result to show all groups
again.
