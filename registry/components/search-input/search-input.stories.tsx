import preview from "../../../.storybook/preview"
import { expect, fn, userEvent } from "storybook/test"
import { SearchInput } from "./search-input"

const meta = preview.meta({
  title: "Component/Application/Search Input",
  component: SearchInput,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Search workspace",
    className: "h-8 w-80",
    onValueChange: fn(),
  },
})

export const Default = meta.story({
  play: async ({ canvas, args }) => {
    const input = canvas.getByRole("textbox", { name: "Search workspace" })
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()
    await userEvent.type(input, "reports")
    await expect(input).toHaveValue("reports")
    await expect(args.onValueChange).toHaveBeenLastCalledWith("reports")
    const clear = canvas.getByRole("button", { name: "Clear search" })
    await userEvent.click(clear)
    await expect(input).toHaveValue("")
    await expect(input).toHaveFocus()
    await expect(args.onValueChange).toHaveBeenLastCalledWith("")
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()
  },
})
