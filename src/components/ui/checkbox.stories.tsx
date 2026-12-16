import preview from "../../../.storybook/preview"
import { fn, expect, userEvent } from "storybook/test"
import { Checkbox } from "./checkbox"

const meta = preview.meta({
  component: Checkbox,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Accept terms",
  },
})

export const Unchecked = meta.story({
  args: {
    onCheckedChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms" })
    await expect(checkbox).toHaveAttribute("aria-checked", "false")
    await userEvent.click(checkbox)
    await expect(checkbox).toHaveAttribute("aria-checked", "true")
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
  },
})

export const Checked = meta.story({
  args: {
    defaultChecked: true,
    onCheckedChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms" })
    await expect(checkbox).toHaveAttribute("aria-checked", "true")
    await userEvent.click(checkbox)
    await expect(checkbox).toHaveAttribute("aria-checked", "false")
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      false,
      expect.anything(),
    )
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms" })
    await expect(checkbox).toHaveAttribute("aria-disabled", "true")
  },
})

export const Indeterminate = meta.story({
  args: {
    indeterminate: true,
  },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms" })
    await expect(checkbox).toHaveAttribute("aria-checked", "mixed")
  },
})
