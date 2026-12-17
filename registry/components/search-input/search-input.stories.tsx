import preview from "../../../.storybook/preview"
import { expect, fn, userEvent, waitFor } from "storybook/test"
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
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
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

export const Inline = meta.story({
  args: {
    className: "h-8",
    variant: "inline",
  },
  decorators: [
    (Story) => (
      <div data-testid="inline-container" className="flex w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, args }) => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
    const input = canvas.getByRole("textbox", { name: "Search workspace" })
    const group = input.closest<HTMLElement>('[data-slot="input-group"]')
    const container = canvas.getByTestId("inline-container")
    await expect(group).toBeVisible()
    await expect(group!.getBoundingClientRect().width).toBeLessThan(
      container.getBoundingClientRect().width,
    )
    await userEvent.type(input, "reports")
    await expect(input).toHaveValue("reports")
    await expect(args.onValueChange).toHaveBeenLastCalledWith("reports")
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await expect(input).toHaveValue("")
    await expect(input).toHaveFocus()
    await expect(args.onValueChange).toHaveBeenLastCalledWith("")
  },
})

export const Mobile = meta.story({
  args: {
    className: "h-8 w-80",
    variant: "inline",
  },
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas, args }) => {
    const trigger = canvas.getByRole("button", { name: "Search workspace" })
    const group = trigger.closest<HTMLElement>('[data-slot="input-group"]')
    await expect(group).toHaveClass("w-8")
    await expect(canvas.queryByRole("textbox")).toBeNull()
    const collapsedWidth = group!.getBoundingClientRect().width
    await userEvent.click(trigger)
    const input = canvas.getByRole("textbox", { name: "Search workspace" })
    await expect(input).toHaveFocus()
    await waitFor(() =>
      expect(group!.getBoundingClientRect().width).toBeGreaterThan(
        collapsedWidth,
      ),
    )
    await userEvent.type(input, "reports")
    await expect(input).toHaveValue("reports")
    await expect(args.onValueChange).toHaveBeenLastCalledWith("reports")
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await expect(input).toHaveValue("")
    await expect(input).toHaveFocus()
    await expect(args.onValueChange).toHaveBeenLastCalledWith("")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(canvas.queryByRole("textbox")).toBeNull())
    await expect(
      canvas.getByRole("button", { name: "Search workspace" }),
    ).toBeVisible()
  },
})
