import {
  CalendarDaysIcon,
  CalendarRangeIcon,
  DoorOpenIcon,
} from "lucide-react"
import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { DisplayOptionsMenu } from "./display-options-menu"

const meta = preview.meta({
  title: "Component/Application/Display Options Menu",
  component: DisplayOptionsMenu,
  args: {
    value: "list",
    onValueChange: fn(),
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Display options" })
    expect(trigger).toHaveTextContent("List")
    expect(trigger.getBoundingClientRect().width).toBeGreaterThan(40)
    await userEvent.click(trigger)
    const listOption = await screen.findByRole("menuitemradio", {
      name: "List",
    })
    const boardOption = screen.getByRole("menuitemradio", { name: "Board" })
    expect(listOption).toHaveAttribute("aria-checked", "true")
    expect(boardOption).toHaveAttribute("aria-checked", "false")
    await userEvent.click(boardOption)
    await expect(args.onValueChange).toHaveBeenCalledWith("board")
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitemradio", { name: "Board" }),
      ).toBeNull(),
    )
  },
})

export const DefaultHidesTimeline = meta.story({
  name: "Default hides timeline",
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    expect(
      await screen.findByRole("menuitemradio", { name: "List" }),
    ).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("menuitemradio", { name: "Board" })).toHaveAttribute(
      "aria-checked",
      "false",
    )
    expect(
      screen.queryByRole("menuitemradio", { name: "Timeline" }),
    ).toBeNull()
  },
})

export const BoardSelected = meta.story({
  args: {
    value: "board",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Display options" })
    expect(trigger).toHaveTextContent("Board")
    await userEvent.click(trigger)
    const listOption = await screen.findByRole("menuitemradio", {
      name: "List",
    })
    const boardOption = screen.getByRole("menuitemradio", { name: "Board" })
    expect(boardOption).toHaveAttribute("aria-checked", "true")
    expect(listOption).toHaveAttribute("aria-checked", "false")
    await userEvent.click(boardOption)
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitemradio", { name: "Board" }),
      ).toBeNull(),
    )
  },
})

export const TimelineOption = meta.story({
  args: {
    layouts: ["list", "board", "timeline"],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    const listOption = await screen.findByRole("menuitemradio", {
      name: "List",
    })
    expect(listOption).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("menuitemradio", { name: "Board" })).toHaveAttribute(
      "aria-checked",
      "false",
    )
    const timelineOption = screen.getByRole("menuitemradio", {
      name: "Timeline",
    })
    expect(timelineOption).toHaveAttribute("aria-checked", "false")
    await userEvent.click(timelineOption)
    await expect(args.onValueChange).toHaveBeenCalledWith("timeline")
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitemradio", { name: "Timeline" }),
      ).toBeNull(),
    )
  },
})

export const TimelineSelected = meta.story({
  args: {
    value: "timeline",
    layouts: ["list", "board", "timeline"],
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Display options" })
    expect(trigger).toHaveTextContent("Timeline")
    await userEvent.click(trigger)
    expect(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    ).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("menuitemradio", { name: "List" })).toHaveAttribute(
      "aria-checked",
      "false",
    )
  },
})

export const TabletShowsLabel = meta.story({
  name: "Tablet shows label",
  globals: {
    viewport: { value: "tablet" },
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Display options" })
    expect(trigger).toHaveTextContent("List")
    expect(getComputedStyle(canvas.getByText("List")).position).not.toBe(
      "absolute",
    )
    expect(trigger.getBoundingClientRect().width).toBeGreaterThan(40)
  },
})

export const MobileIconOnly = meta.story({
  name: "Mobile icon only",
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Display options" })
    expect(trigger).toHaveTextContent("List")
    expect(getComputedStyle(canvas.getByText("List")).position).toBe(
      "absolute",
    )
    expect(trigger.getBoundingClientRect().width).toBeLessThanOrEqual(40)
  },
})

const viewOptions = [
  { value: "week", label: "Week", icon: <CalendarRangeIcon /> },
  { value: "month", label: "Month", icon: <CalendarDaysIcon /> },
  { value: "rooms", label: "Rooms", icon: <DoorOpenIcon /> },
]

export const CustomOptions = meta.story({
  name: "Custom view options",
  render: () => (
    <DisplayOptionsMenu
      value="month"
      onValueChange={fn()}
      options={viewOptions}
      triggerLabel="View"
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "View" })
    expect(trigger).toHaveTextContent("Month")
    await userEvent.click(trigger)
    const week = await screen.findByRole("menuitemradio", { name: "Week" })
    const month = screen.getByRole("menuitemradio", { name: "Month" })
    const rooms = screen.getByRole("menuitemradio", { name: "Rooms" })
    expect(month).toHaveAttribute("aria-checked", "true")
    expect(week).toHaveAttribute("aria-checked", "false")
    expect(rooms).toHaveAttribute("aria-checked", "false")
  },
})
