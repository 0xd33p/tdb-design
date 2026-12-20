# Calendar 01

Edit only `data.json` to change the calendar page content. The components, schema
and icons are fixed so the page keeps the design system tokens of the host
project.

`data.json` contains:

- `brand`, `user`, `userMenu`: sidebar identity and the account menus in the sidebar footer and site header
- `navMain`, `navWork`, `navSecondary`: sidebar navigation, flat Work links and
  actions
- `header`: page header title and right-side `Add calendar entry` action
- `calendar.labels`: labels for the toolbar, filters, weekdays, kind names,
  detail dialog, form validation, sidebar card and room board
- `calendar.branches`, `calendar.rooms`: branch options and active meeting
  rooms with their branch
- `calendar.departments`, `calendar.projects`, `calendar.people`: options for
  the entry form and attendees
- `calendar.entries`: calendar entries with a kind, title, all-day flag, ISO
  start and end dates, optional room, branch, location, department, guest,
  project, note, creator, attendees and per-entry `can` flags

`icons.tsx` maps the icon names in `data.json` to fixed lucide icons. The block
uses semantic theme tokens only, so changing the host project's preset updates
the page without editing the block.

`calendar-01.tsx` composes the reusable `AppSidebar`, `NavUser`, `SiteHeader`,
`PageHeader`, `WorkspaceLayout`, `PersonAvatar`, `MarkdownEditor`, `Button`,
`Select`, `ScrollArea`, `Dialog`, `AlertDialog`, `Alert`, `Badge`, `Card`,
`Carousel`, `Checkbox`, `Field`, `Input` and `Popover` components installed as
registry dependencies. On tablet and desktop, the sidebar inset fills the viewport with
the site header above the bordered content frame and the calendar keeps its own
scrolling; on mobile the page layout stays full-height. The sidebar footer and
site header both show the account menu from `user` and `userMenu`; the site
header also holds the breadcrumb, and the page header inside the frame keeps the
page title and action. Its sidebar shares the workspace navigation of the other
application blocks with Calendar active. The header action opens the create
dialog in the same shell as the Create Issue dialog, with an accessible hidden
heading, a borderless title row and ghost close control, a markdown note under
the title, a compact When row for the date and time controls, a wrap row of
property pickers for type, room, department, project, location and attendees,
and a sticky footer with Cancel and Save; `headerActions` adds extra page header
actions. The default sidebar footer renders an upcoming card for entries in the
next three days above the account menu.

The toolbar moves to the previous or next period, returns to today and switches
between week, month and room board views through the shared display options
menu. Its filter menu filters by kind, branch and room; the Clear filters
action resets all three. On narrow screens the filter menu and view menu stack
under the period navigation and show only their icons, while tablet and desktop
show the labels. The week
view lists all-day entries above an hourly grid, merges timed entries into lanes
when they overlap and keeps the header visible while scrolling. The month view
shows up to three entries per day with a popover for the rest. The room board
shows one row per active room for the selected day, with all-day entries and
bookable hourly cells; clicking a free cell opens the create dialog prefilled
with the room, date and hour.

Clicking an entry opens its detail dialog with time, duration, place,
department, guest, project, note, attendees and creator. Editable entries show
Edit and Delete actions; editing reuses the entry form in place and deleting
asks for confirmation. The create and edit forms validate required title,
dates, time order and guest name, check room double-booking locally and show the
conflicting entry in an alert.

The block accepts `defaultMode`, `defaultDate`, `defaultEntryId`, `canCreate`,
`canUpdate`, `canDelete`, `renderPage`, `onEntriesChange`, `onEntryOpen` and
`onEntryClose`. `renderPage` receives `{ header, content }` so a host can wrap
both in its own page frame.
Do not edit the component files when customizing a page.
