import { expect, fn } from "storybook/test"

import preview from "../../../.storybook/preview"
import { SelectionBar } from "./selection-bar"

const meta = preview.meta({
  title: "Component/Application/Selection Bar",
  component: SelectionBar,
  args: {
    selectedCount: 1,
    onDelete: fn(),
    onClearSelection: fn(),
  },
})

export const Single = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    expect(canvas.getByRole("status")).toHaveTextContent("1 row selected")
    const deleteButton = canvas.getByRole("button", { name: "Delete" })
    expect(deleteButton).toHaveClass("bg-danger", "text-danger-foreground")
    await userEvent.click(
      canvas.getByRole("button", { name: "Clear selection" }),
    )
    await expect(args.onClearSelection).toHaveBeenCalledOnce()
    await userEvent.click(deleteButton)
    await expect(args.onDelete).toHaveBeenCalledOnce()
  },
})

export const Multiple = meta.story({
  args: { selectedCount: 3 },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("status")).toHaveTextContent("3 rows selected")
  },
})

export const Hidden = meta.story({
  args: { selectedCount: 0 },
  play: async ({ canvas }) => {
    expect(canvas.queryByRole("status")).toBeNull()
  },
})
