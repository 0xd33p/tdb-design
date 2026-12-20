import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { expectWorkspaceViewportLocked } from "../../../.storybook/workspace-layout"
import { expectToolbarControlHeights } from "../../../.storybook/toolbar"
import rawData from "./data.json"
import { Notification01 } from "./notification-01"
import { notification01DataSchema } from "./schema"

const parsedData = notification01DataSchema.parse(rawData)
const emptyData = {
  ...parsedData,
  notifications: {
    ...parsedData.notifications,
    items: [],
  },
}
const noticeData = notification01DataSchema.parse({
  ...rawData,
  notifications: {
    ...rawData.notifications,
    filters: [
      ...rawData.notifications.filters,
      { value: "notice", label: "Updates" },
    ],
    items: [
      {
        id: "notification-notice-120",
        type: "notice",
        actor: "maya-johnson",
        createdAt: "5m ago",
        group: "today",
        unread: true,
        title: "You're invited: Design sync",
        body: "Maya Johnson invited you to this calendar entry",
      },
      ...rawData.notifications.items,
    ],
  },
})

const meta = preview.meta({
  title: "Block/Application/Notification",
  component: Notification01,
  parameters: {
    layout: "fullscreen",
  },
})

export const NotificationList = meta.story({
  name: "Notification List",
  render: () => <Notification01 />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Notification", level: 1 }),
    ).toBeVisible()
    const searchControl = window.matchMedia("(max-width: 767px)").matches
      ? canvas.getByRole("button", { name: "Search notifications" })
      : canvas.getByRole("textbox", { name: "Search notifications" })
    expectToolbarControlHeights([
      canvas.getByRole("combobox", { name: "Filter notifications" }),
      searchControl.closest('[data-slot="input-group"]'),
      canvas.getByRole("button", { name: /Unread only/ }),
    ])
    const markAll = canvas.getByRole("button", { name: "Mark all read" })
    expect(markAll.closest("header")).not.toBeNull()
    expect(canvas.getAllByRole("button", { name: "Mark all read" })).toHaveLength(
      1,
    )
    expect(canvas.getByRole("button", { name: "Luyen Bui account menu" })).toBeVisible()
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(canvas.getByRole("button", { name: /luyen@example\.com/i })).toBeVisible()
      const notificationLink = canvas
        .getAllByRole("link", { name: "Notification" })
        .find(
          (item) => item.getAttribute("data-slot") === "sidebar-menu-button",
        )
      expect(notificationLink).toHaveAttribute("data-active")
      expect(
        notificationLink
          ?.closest("li")
          ?.querySelector('[data-slot="sidebar-menu-badge"]'),
      ).toHaveTextContent("4")
      expectWorkspaceViewportLocked()
      const sidebar = document.querySelector(
        '[data-slot="sidebar"][data-state]',
      )
      const rail = document.querySelector<HTMLButtonElement>(
        '[data-slot="sidebar-rail"]',
      )
      expect(sidebar).toHaveAttribute("data-state", "expanded")
      expect(rail).not.toBeNull()
      if (rail) {
        await userEvent.click(rail)
        await waitFor(() =>
          expect(sidebar).toHaveAttribute("data-state", "collapsed"),
        )
        await userEvent.click(rail)
        await waitFor(() =>
          expect(sidebar).toHaveAttribute("data-state", "expanded"),
        )
      }
    }

    const today = canvas.getByRole("region", { name: "Today" })
    expect(canvas.getByRole("heading", { name: "Yesterday" })).toBeVisible()
    expect(canvas.getByRole("heading", { name: "Earlier" })).toBeVisible()
    expect(today).toHaveTextContent("Maya Johnson")
    expect(today).toHaveTextContent("mentioned you in")
    expect(today).toHaveTextContent("DIN-101")
    expect(today).toHaveTextContent("Refine issue list drag interactions")
    expect(today).toHaveTextContent(
      "can you check the empty states before we hand this off?",
    )
    expect(today).toHaveTextContent("Sarah Chen")
    expect(today).toHaveTextContent("from Todo")
    expect(today).toHaveTextContent("In Progress")

    await userEvent.click(
      canvas.getByRole("button", { name: "Collapse Today" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Expand Today" }),
      ).toBeVisible(),
    )
    expect(canvas.getByRole("region", { name: "Today" })).not.toHaveTextContent(
      "Maya Johnson",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Expand Today" }))
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Today" })).toHaveTextContent(
        "Maya Johnson",
      ),
    )
  },
})

export const MarkNotificationAsRead = meta.story({
  name: "Mark notification as read",
  render: () => <Notification01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Mark DIN-101 as read" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Mark DIN-101 as unread" }),
      ).toBeVisible(),
    )
    expect(
      canvas.getByRole("button", { name: /Unread only/ }),
    ).toHaveTextContent("3")
    expect(
      canvas
        .getByRole("button", { name: "Mark DIN-101 as unread" })
        .closest("li"),
    ).toHaveAttribute("data-unread", "false")
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(
        canvas
          .getAllByRole("link", { name: "Notification" })
          .find(
            (item) => item.getAttribute("data-slot") === "sidebar-menu-button",
          )
          ?.closest("li")
          ?.querySelector('[data-slot="sidebar-menu-badge"]'),
      ).toHaveTextContent("3")
    }
  },
})

export const MarkAllRead = meta.story({
  name: "Mark all read",
  render: () => <Notification01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Mark all read" }))
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Mark all read" }),
      ).toBeDisabled(),
    )
    expect(
      canvas.getByRole("button", { name: /Unread only/ }),
    ).toHaveTextContent("0")
    expect(
      canvas.queryByRole("button", { name: /^Mark DIN-.* as read$/ }),
    ).toBeNull()
    expect(
      canvas.getAllByRole("button", { name: /^Mark DIN-.* as unread$/ }),
    ).toHaveLength(11)
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(
        canvas
          .getAllByRole("link", { name: "Notification" })
          .find(
            (item) => item.getAttribute("data-slot") === "sidebar-menu-button",
          )
          ?.closest("li")
          ?.querySelector('[data-slot="sidebar-menu-badge"]'),
      ).toBeNull()
    }

    await userEvent.click(canvas.getByRole("button", { name: /Unread only/ }))
    await waitFor(() =>
      expect(
        canvas.getByText("No notifications match your filters"),
      ).toBeVisible(),
    )
    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }))
    await waitFor(() =>
      expect(canvas.getByRole("heading", { name: "Today" })).toBeVisible(),
    )
    expect(
      canvas.getByRole("button", { name: /Unread only/ }),
    ).toHaveAttribute("aria-pressed", "false")
    expect(canvas.getByRole("button", { name: "Mark all read" })).toBeDisabled()
  },
})

export const FilterMentions = meta.story({
  name: "Filter mentions",
  render: () => <Notification01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("combobox", { name: "Filter notifications" }),
    )
    await userEvent.click(
      await screen.findByRole("option", { name: "Mentions" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Today" })).toHaveTextContent(
        "DIN-104",
      ),
    )
    const today = canvas.getByRole("region", { name: "Today" })
    expect(today).toHaveTextContent("DIN-101")
    expect(today).not.toHaveTextContent("DIN-112")
    expect(today).not.toHaveTextContent("DIN-111")
    const earlier = canvas.getByRole("region", { name: "Earlier" })
    expect(earlier).toHaveTextContent("DIN-114")
    expect(earlier).not.toHaveTextContent("DIN-088")

    await userEvent.click(canvas.getByRole("button", { name: /Unread only/ }))
    await waitFor(() =>
      expect(
        canvas.getByRole("region", { name: "Today" }),
      ).not.toHaveTextContent("DIN-096"),
    )
    expect(canvas.queryByRole("region", { name: "Yesterday" })).toBeNull()
    expect(canvas.queryByRole("region", { name: "Earlier" })).toBeNull()
    expect(canvas.getByRole("region", { name: "Today" })).toHaveTextContent(
      "DIN-104",
    )
  },
})

export const SearchAndClear = meta.story({
  name: "Search and clear filters",
  render: () => <Notification01 />,
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("textbox", {
      name: "Search notifications",
    })
    await userEvent.type(search, "roadmap")
    await waitFor(() =>
      expect(canvas.queryByRole("region", { name: "Yesterday" })).toBeNull(),
    )
    expect(canvas.getByRole("region", { name: "Today" })).toHaveTextContent(
      "DIN-112",
    )
    expect(canvas.getByRole("region", { name: "Today" })).not.toHaveTextContent(
      "DIN-101",
    )

    await userEvent.click(canvas.getByRole("button", { name: /Unread only/ }))
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Today" })).toHaveTextContent(
        "DIN-112",
      ),
    )
    await userEvent.clear(search)
    await userEvent.type(search, "avatar")
    await waitFor(() =>
      expect(
        canvas.getByText("No notifications match your filters"),
      ).toBeVisible(),
    )

    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }))
    await waitFor(() =>
      expect(canvas.getByRole("heading", { name: "Today" })).toBeVisible(),
    )
    expect(
      canvas.getByRole("textbox", { name: "Search notifications" }),
    ).toHaveValue("")
    expect(
      canvas.getByRole("button", { name: /Unread only/ }),
    ).toHaveAttribute("aria-pressed", "false")
    expect(
      canvas.getByRole("combobox", { name: "Filter notifications" }),
    ).toHaveTextContent("All notifications")
  },
})

export const NoticeNotification = meta.story({
  name: "Notice notification",
  render: () => <Notification01 data={noticeData} />,
  play: async ({ canvas, userEvent }) => {
    const today = canvas.getByRole("region", { name: "Today" })
    expect(today).toHaveTextContent("You're invited: Design sync")
    expect(today).toHaveTextContent(
      "Maya Johnson invited you to this calendar entry",
    )
    await userEvent.click(
      canvas.getByRole("combobox", { name: "Filter notifications" }),
    )
    await userEvent.click(await screen.findByRole("option", { name: "Updates" }))
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Today" })).not.toHaveTextContent(
        "DIN-101",
      ),
    )
    expect(canvas.getByRole("region", { name: "Today" })).toHaveTextContent(
      "You're invited: Design sync",
    )
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Mark You're invited: Design sync as read",
      }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", {
          name: "Mark You're invited: Design sync as unread",
        }),
      ).toBeVisible(),
    )
  },
})

export const EmptyInbox = meta.story({
  name: "Empty inbox",
  render: () => <Notification01 data={emptyData} />,
  play: async ({ canvas }) => {
    expect(canvas.getByText("You're all caught up")).toBeVisible()
    expect(
      canvas.getByText(
        "New mentions, comments and assignment updates will show up here.",
      ),
    ).toBeVisible()
    expect(canvas.getByRole("button", { name: "Mark all read" })).toBeDisabled()
    expect(
      canvas.queryByRole("button", { name: "Clear filters" }),
    ).toBeNull()
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(
        canvas
          .getAllByRole("link", { name: "Notification" })
          .find(
            (item) => item.getAttribute("data-slot") === "sidebar-menu-button",
          )
          ?.closest("li")
          ?.querySelector('[data-slot="sidebar-menu-badge"]'),
      ).toBeNull()
    }
  },
})

export const CustomPageFrame = meta.story({
  name: "Custom page frame",
  render: () => (
    <Notification01
      renderPage={({ header, content }) => (
        <div
          data-testid="custom-page-frame"
          className="flex min-h-0 min-w-0 flex-1 flex-col"
        >
          {header}
          <div
            data-testid="custom-page-content"
            className="flex min-h-0 min-w-0 flex-1 flex-col"
          >
            {content}
          </div>
        </div>
      )}
    />
  ),
  play: async ({ canvas }) => {
    const frame = canvas.getByTestId("custom-page-frame")
    const heading = canvas.getByRole("heading", {
      name: "Notification",
      level: 1,
    })
    const content = canvas.getByTestId("custom-page-content")
    expect(frame.contains(heading)).toBe(true)
    expect(frame.contains(content)).toBe(true)
    expect(content.contains(heading)).toBe(false)
    expect(content.textContent).not.toBe("")
  },
})

export const CustomSiteHeader = meta.story({
  name: "Custom site header",
  render: () => (
    <Notification01
      homeLabel="Home"
      homeHref="#home"
      renderSiteHeader={(breadcrumb) => (
        <header
          data-testid="host-site-header"
          className="flex h-(--header-height) shrink-0 items-center gap-2 px-4"
        >
          {breadcrumb}
        </header>
      )}
    />
  ),
  play: async ({ canvas }) => {
    const header = canvas.getByTestId("host-site-header")
    expect(header).toBeVisible()
    expect(
      header.contains(
        canvas.getByRole("navigation", { name: "breadcrumb" }),
      ),
    ).toBe(true)
    expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "#home",
    )
    expect(canvas.queryByRole("link", { name: "Workspace" })).toBeNull()
    expect(
      canvas.queryByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeNull()
  },
})
