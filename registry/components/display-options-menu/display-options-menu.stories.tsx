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
