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
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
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
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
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
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    expect(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    ).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("menuitemradio", { name: "List" })).toHaveAttribute(
      "aria-checked",
      "false",
    )
  },
})
