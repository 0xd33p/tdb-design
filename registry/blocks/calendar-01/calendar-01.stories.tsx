import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { findWorkspaceScrollViewport } from "../../../.storybook/workspace-layout"
import rawData from "./data.json"
import { Calendar01 } from "./calendar-01"
import { calendar01DataSchema } from "./schema"

const DATE = "2026-12-17"
const parsedData = calendar01DataSchema.parse(rawData)
const emptyRoomsData = {
  ...parsedData,
  calendar: {
    ...parsedData.calendar,
    rooms: [],
  },
}

const meta = preview.meta({
  title: "Block/Application/Calendar",
  component: Calendar01,
  parameters: {
    layout: "fullscreen",
  },
})

export const WeekView = meta.story({
  name: "Week view",
  render: () => <Calendar01 defaultDate={DATE} />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Calendar", level: 1 }),
    ).toBeVisible()
    const createEntry = canvas.getByRole("button", {
      name: "Add calendar entry",
    })
    expect(createEntry.closest("header")).not.toBeNull()
    expect(
      canvas.getAllByRole("button", { name: "Add calendar entry" }),
    ).toHaveLength(1)
    expect(
      canvas.getByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeVisible()
    expect(canvas.getByRole("navigation", { name: "breadcrumb" })).toHaveTextContent(
      "Calendar",
    )
    expect(canvas.getByTestId("calendar-period")).toHaveTextContent(
      "14 Dec – 20 Dec 2026",
    )
    expect(canvas.getByTestId("calendar-week")).toBeVisible()
    expect(canvas.getByRole("button", { name: "View" })).toHaveTextContent(
      "Week",
    )
    expect(
      canvas.getByRole("button", { name: /Design sync/ }),
    ).toBeVisible()
    expect(
      canvas.getByRole("button", { name: /Client visit: Acme/ }),
    ).toBeVisible()
    expect(
      canvas.getByRole("button", { name: /Company offsite/ }),
    ).toBeVisible()
    if (!window.matchMedia("(max-width: 767px)").matches) {
      const card = canvas.getByTestId("sidebar-calendar-card")
      expect(card).toBeVisible()
      expect(card).toHaveTextContent("Today's calendar")
      expect(card).toHaveTextContent("Company offsite")
      expect(canvas.getByRole("button", { name: /luyen@example\.com/i })).toBeVisible()
      expect(document.documentElement.scrollHeight).toBeLessThanOrEqual(
        window.innerHeight + 1,
      )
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

    await userEvent.click(
      canvas.getByRole("button", { name: "Next period" }),
    )
    await waitFor(() =>
      expect(canvas.getByTestId("calendar-period")).toHaveTextContent(
        "21 Dec – 27 Dec 2026",
      ),
    )
    expect(canvas.getByTestId("calendar-week")).not.toHaveTextContent(
      "Design sync",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Today" }))
    await waitFor(() =>
      expect(canvas.getByTestId("calendar-period")).toHaveTextContent(
        "14 Dec – 20 Dec 2026",
      ),
    )
    expect(
      canvas.getByRole("button", { name: /Design sync/ }),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole("button", { name: "View" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Month" }),
    )
    await waitFor(() =>
      expect(canvas.getByTestId("calendar-month")).toBeVisible(),
    )
    expect(canvas.getByTestId("calendar-period")).toHaveTextContent(
      "December 2026",
    )
    expect(canvas.getByRole("button", { name: "View" })).toHaveTextContent(
      "Month",
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "View" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Rooms" }),
    )
    await waitFor(() =>
      expect(canvas.getByTestId("calendar-rooms")).toBeVisible(),
    )
    expect(canvas.getByTestId("calendar-period")).toHaveTextContent(
      "Thursday, 17 Dec 2026",
    )
    expect(canvas.getByRole("button", { name: "View" })).toHaveTextContent(
      "Rooms",
    )
  },
})

export const MonthView = meta.story({
  name: "Month view",
  render: () => <Calendar01 defaultDate={DATE} defaultMode="month" />,
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByTestId("calendar-period")).toHaveTextContent(
      "December 2026",
    )
    expect(canvas.getByTestId("calendar-month")).toBeVisible()
    const more = canvas.getByRole("button", { name: "+3 more" })
    expect(more).toBeVisible()
    await userEvent.click(more)
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /Client follow-up/ }),
      ).toBeVisible(),
    )
    expect(screen.getByText("2026-12-17")).toBeVisible()
    const popoverEntry = screen
      .getAllByRole("button", { name: /Design sync/ })
      .at(-1)
    expect(popoverEntry).toBeDefined()
    if (popoverEntry) await userEvent.click(popoverEntry)
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Design sync" }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
  },
})

export const RoomBoardView = meta.story({
  name: "Room board",
  render: () => <Calendar01 defaultDate={DATE} defaultMode="rooms" />,
  play: async ({ canvas, userEvent }) => {
    const board = canvas.getByTestId("calendar-rooms")
    expect(board).toBeVisible()
    expect(board).toHaveTextContent("Phoenix")
    expect(board).toHaveTextContent("Orchid")
    expect(board).toHaveTextContent("Sunrise")
    expect(canvas.getByTestId("room-all-day-sunrise")).toHaveTextContent(
      "Summit day",
    )
    expect(canvas.getByTestId("room-all-day-sunrise")).toHaveTextContent(
      "All day",
    )
    await userEvent.click(
      canvas.getByRole("button", { name: /Design sync/ }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Design sync" }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Book Phoenix at 11:00" }),
    )
    const form = await screen.findByRole("dialog", {
      name: "Add calendar entry",
    })
    await waitFor(() => expect(form).toBeVisible())
    expect(
      screen.getByRole("button", { name: "Room: Phoenix" }),
    ).toHaveTextContent("Phoenix")
    expect(screen.getByLabelText("Start time")).toHaveValue("11:00")
    expect(screen.getByLabelText("End time")).toHaveValue("12:00")
    await userEvent.type(
      screen.getByRole("textbox", { name: /Title/ }),
      "Board booking",
    )
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: /Board booking/ }),
      ).toBeVisible(),
    )
  },
})

export const UpcomingCard = meta.story({
  name: "Upcoming card",
  render: () => <Calendar01 defaultDate={DATE} />,
  play: async ({ canvas, userEvent }) => {
    const mobile = window.matchMedia("(max-width: 767px)").matches
    if (mobile) {
      await userEvent.click(
        canvas.getByRole("button", { name: "Toggle Sidebar" }),
      )
    } else {
      const sidebar = document.querySelector<HTMLElement>(
        '[data-slot="sidebar"][data-state]',
      )
      const collapsed = sidebar?.getAttribute("data-state") === "collapsed"
      expect(collapsed).toBe(false)
      const viewport = findWorkspaceScrollViewport()
      expect(viewport).toBeVisible()
    }
    const card = await screen.findByTestId("sidebar-calendar-card")
    expect(card).toHaveTextContent("Today's calendar")
    const first = card.querySelector<HTMLAnchorElement>("a")
    expect(first).toHaveTextContent("Company offsite")
    if (first) await userEvent.click(first)
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Company offsite" }),
      ).toBeVisible(),
    )
    expect(screen.getByText("Da Nang office")).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
  },
})

export const EntryDetailEdit = meta.story({
  name: "Entry detail and edit",
  render: () => (
    <Calendar01 defaultDate={DATE} defaultEntryId="entry-design-sync" />
  ),
  play: async ({ canvas, userEvent }) => {
    const dialog = await screen.findByRole("dialog", { name: "Design sync" })
    await waitFor(() => expect(dialog).toBeVisible())
    expect(dialog).toHaveTextContent("09:00 17 Dec 2026 – 10:00 17 Dec 2026")
    expect(dialog).toHaveTextContent("60 minutes")
    expect(dialog).toHaveTextContent("Phoenix · Hanoi · Room 3")
    expect(dialog).toHaveTextContent("Design")
    expect(dialog).toHaveTextContent("Luyen Bui")
    expect(dialog).toHaveTextContent("Maya Johnson")
    expect(dialog).toHaveTextContent(
      "Review dashboard copy before the client call.",
    )
    expect(dialog).toHaveTextContent("Maya Johnson")

    await userEvent.click(
      screen.getByRole("button", { name: "Edit" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "Edit calendar entry" }),
      ).toBeVisible(),
    )
    const title = screen.getByRole("textbox", { name: /Title/ })
    await userEvent.clear(title)
    await userEvent.type(title, "Design sync updated")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Design sync updated" }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
    expect(
      canvas.getByRole("button", { name: /Design sync updated/ }),
    ).toBeVisible()
  },
})

export const DeleteEntry = meta.story({
  name: "Delete entry",
  render: () => (
    <Calendar01 defaultDate={DATE} defaultEntryId="entry-client-follow-up" />
  ),
  play: async ({ canvas, userEvent }) => {
    await screen.findByRole("dialog", { name: "Client follow-up" })
    await userEvent.click(
      screen.getByRole("button", { name: "Delete" }),
    )
    const alert = await screen.findByRole("alertdialog")
    await waitFor(() => expect(alert).toBeVisible())
    expect(alert).toHaveTextContent("Delete calendar entry")
    expect(alert).toHaveTextContent("Client follow-up")
    const confirm = Array.from(alert.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Delete",
    )
    expect(confirm).toBeDefined()
    await userEvent.click(confirm as HTMLButtonElement)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
    expect(
      canvas.queryByRole("button", { name: /Client follow-up/ }),
    ).toBeNull()
  },
})

export const CreateEntry = meta.story({
  name: "Create entry",
  render: () => <Calendar01 defaultDate={DATE} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add calendar entry" }),
    )
    const initialDialog = await screen.findByRole("dialog", {
      name: "Add calendar entry",
    })
    await waitFor(() => expect(initialDialog).toBeVisible())
    const titleField = screen.getByRole("textbox", { name: "Title" })
    expect(titleField).toHaveAttribute("placeholder", "Title")
    expect(getComputedStyle(titleField).borderTopWidth).toBe("0px")
    expect(titleField).toHaveFocus()
    expect(screen.getByRole("textbox", { name: "Note" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Type: Meeting" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Room: No room" })).toBeVisible()
    expect(
      screen.getByRole("button", { name: "Department: No department" }),
    ).toBeVisible()
    expect(screen.getByRole("button", { name: "Attendees" })).toBeVisible()
    expect(screen.getByLabelText("Location")).toBeVisible()
    expect(screen.queryByRole("button", { name: /^Project:/ })).toBeNull()
    const cancel = screen.getByRole("button", { name: "Cancel" })
    expect(cancel.parentElement).toHaveClass("justify-between")
    expect(getComputedStyle(cancel.parentElement!).borderTopWidth).toBe("0px")
    await userEvent.click(cancel)
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())

    await userEvent.click(
      canvas.getByRole("button", { name: "Add calendar entry" }),
    )
    const reopenedDialog = await screen.findByRole("dialog", {
      name: "Add calendar entry",
    })
    await waitFor(() => expect(reopenedDialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())

    await userEvent.click(
      canvas.getByRole("button", { name: "Add calendar entry" }),
    )
    const dialog = await screen.findByRole("dialog", {
      name: "Add calendar entry",
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.getByText("A title is required")).toBeVisible(),
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: /Title/ }),
      "Team lunch",
    )
    const allDay = screen.getByRole("checkbox", { name: "All day" })
    await userEvent.click(allDay)
    await waitFor(() =>
      expect(screen.queryByLabelText("Start time")).toBeNull(),
    )
    expect(screen.getByLabelText("Start date")).toBeVisible()
    await userEvent.click(allDay)
    await waitFor(() =>
      expect(screen.getByLabelText("Start time")).toBeVisible(),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "Type: Meeting" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Event" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Project: No project" }),
      ).toBeVisible(),
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Type: Event" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Guest visit" }),
    )
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: /^Project:/ })).toBeNull(),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "Attendees" }),
    )
    const attendeeSearch = await screen.findByRole("textbox", {
      name: "Search people",
    })
    await userEvent.type(attendeeSearch, "Maya")
    await userEvent.click(
      await screen.findByRole("button", { name: "Maya Johnson" }),
    )
    expect(
      screen.getByRole("button", { name: "Attendees (1)" }),
    ).toBeVisible()
    const removeAttendee = screen.getByRole("button", {
      name: "Remove Maya Johnson",
    })
    expect(removeAttendee).toBeVisible()
    await userEvent.click(removeAttendee)
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "Remove Maya Johnson" }),
      ).toBeNull(),
    )
    expect(screen.getByRole("button", { name: "Attendees" })).toBeVisible()

    await userEvent.click(screen.getByRole("textbox", { name: "Note" }))
    await userEvent.keyboard("Bring **printed** notes")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(
        screen.getByText("A guest visit needs the guest's name"),
      ).toBeVisible(),
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: /Guest name/ }),
      "Elena Park",
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Guest organisation" }),
      "Acme Corp",
    )
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: /Team lunch/ }),
      ).toBeVisible(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: /Team lunch/ }),
    )
    const detail = await screen.findByRole("dialog", { name: "Team lunch" })
    expect(detail).toHaveTextContent("Elena Park · Acme Corp")
    expect(detail).toHaveTextContent("Guest visit")
    expect(detail).toHaveTextContent("Bring printed notes")
  },
})

export const RoomConflict = meta.story({
  name: "Room conflict",
  render: () => <Calendar01 defaultDate={DATE} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add calendar entry" }),
    )
    const dialog = await screen.findByRole("dialog", {
      name: "Add calendar entry",
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.type(
      screen.getByRole("textbox", { name: /Title/ }),
      "Room clash",
    )
    await userEvent.click(screen.getByRole("button", { name: "Room: No room" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Phoenix · Hanoi" }),
    )
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    const alert = await screen.findByRole("alert")
    await waitFor(() =>
      expect(alert).toHaveTextContent("The room is already booked"),
    )
    expect(alert).toHaveTextContent("Design sync")
    expect(screen.getByRole("dialog", { name: "Add calendar entry" })).toBeVisible()
    await userEvent.clear(screen.getByLabelText("Start time"))
    await userEvent.type(screen.getByLabelText("Start time"), "11:00")
    await userEvent.clear(screen.getByLabelText("End time"))
    await userEvent.type(screen.getByLabelText("End time"), "12:00")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).toBeNull(),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: /Room clash/ }),
      ).toBeVisible(),
    )
  },
})

export const FilterEntries = meta.story({
  name: "Filter entries",
  render: () => <Calendar01 defaultDate={DATE} />,
  play: async ({ canvas, userEvent }) => {
    const week = canvas.getByTestId("calendar-week")
    await userEvent.click(canvas.getByRole("button", { name: "Filter" }))
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Filter by type" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Guest visit" }),
    )
    await waitFor(() => {
      expect(week).toHaveTextContent("Client visit: Acme")
      expect(week).not.toHaveTextContent("Design sync")
    })
    expect(canvas.getByRole("button", { name: "Filter" })).toHaveTextContent(
      "1",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Filter" }))
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Clear filters" }),
    )
    await waitFor(() =>
      expect(week).toHaveTextContent("Design sync"),
    )
  },
})

export const ReadOnly = meta.story({
  name: "Read-only",
  render: () => (
    <Calendar01
      defaultDate={DATE}
      canCreate={false}
      canUpdate={false}
      canDelete={false}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.queryByRole("button", { name: "Add calendar entry" }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole("button", { name: /Design sync/ }),
    )
    const dialog = await screen.findByRole("dialog", { name: "Design sync" })
    await waitFor(() => expect(dialog).toBeVisible())
    expect(screen.queryByRole("button", { name: "Edit" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Delete" })).toBeNull()
    expect(screen.getByRole("button", { name: "Cancel" })).toBeVisible()
  },
})

export const EmptyRooms = meta.story({
  name: "Empty rooms",
  render: () => (
    <Calendar01
      data={emptyRoomsData}
      defaultDate={DATE}
      defaultMode="rooms"
    />
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByText("No meeting rooms")).toBeVisible()
    expect(
      canvas.getByText(
        "This branch has no active meeting rooms. Add one under Meeting rooms.",
      ),
    ).toBeVisible()
  },
})

export const MobileToolbar = meta.story({
  name: "Mobile toolbar",
  render: () => <Calendar01 defaultDate={DATE} />,
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas }) => {
    const viewMenu = canvas.getByRole("button", { name: "View" })
    expect(viewMenu).toHaveTextContent("Week")
    expect(getComputedStyle(canvas.getByText("Week")).position).toBe(
      "absolute",
    )
    expect(viewMenu.getBoundingClientRect().width).toBeLessThanOrEqual(40)
    const filter = canvas.getByRole("button", { name: "Filter" })
    expect(filter.getBoundingClientRect().width).toBeLessThanOrEqual(40)
  },
})

export const MobileRoomBoardScrollbar = meta.story({
  name: "Mobile room board scrollbar",
  render: () => <Calendar01 defaultDate={DATE} defaultMode="rooms" />,
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas }) => {
    const board = canvas.getByTestId("calendar-rooms")
    await waitFor(() => {
      const scrollbar = board.querySelector<HTMLElement>(
        '[data-slot="scroll-area-scrollbar"][data-orientation="horizontal"]',
      )
      expect(scrollbar).not.toBeNull()
      expect(scrollbar?.getBoundingClientRect().height).toBeLessThanOrEqual(12)
      const thumb = scrollbar?.querySelector<HTMLElement>(
        '[data-slot="scroll-area-thumb"]',
      )
      expect(thumb).not.toBeNull()
      expect(thumb?.getBoundingClientRect().height).toBeGreaterThan(0)
      expect(thumb?.getBoundingClientRect().height).toBeLessThanOrEqual(12)
    })
  },
})

export const MobileMonthScrollbar = meta.story({
  name: "Mobile month scrollbar",
  render: () => <Calendar01 defaultDate={DATE} defaultMode="month" />,
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas }) => {
    const board = canvas.getByTestId("calendar-month")
    await waitFor(() => {
      const scrollbar = board.querySelector<HTMLElement>(
        '[data-slot="scroll-area-scrollbar"][data-orientation="horizontal"]',
      )
      expect(scrollbar).not.toBeNull()
      expect(scrollbar?.getBoundingClientRect().height).toBeLessThanOrEqual(12)
      const thumb = scrollbar?.querySelector<HTMLElement>(
        '[data-slot="scroll-area-thumb"]',
      )
      expect(thumb).not.toBeNull()
      expect(thumb?.getBoundingClientRect().height).toBeGreaterThan(0)
      expect(thumb?.getBoundingClientRect().height).toBeLessThanOrEqual(12)
    })
  },
})

export const CustomPageFrame = meta.story({
  name: "Custom page frame",
  render: () => (
    <Calendar01
      defaultDate={DATE}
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
    const heading = canvas.getByRole("heading", { name: "Calendar", level: 1 })
    const content = canvas.getByTestId("custom-page-content")
    expect(frame.contains(heading)).toBe(true)
    expect(frame.contains(content)).toBe(true)
    expect(content.contains(heading)).toBe(false)
    expect(content.textContent).not.toBe("")
  },
})
