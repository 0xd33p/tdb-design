import preview from "../../../.storybook/preview"
import { fn, expect, userEvent } from "storybook/test"
import { Toggle } from "./toggle"

const meta = preview.meta({
  component: Toggle,
  parameters: { layout: "centered" },
  args: {
    children: "Bold",
  },
})

export const Default = meta.story({
  args: {
    onPressedChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" })
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await expect(args.onPressedChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
  },
})

export const Pressed = meta.story({
  args: {
    defaultPressed: true,
    onPressedChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" })
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await expect(args.onPressedChange).toHaveBeenCalledWith(
      false,
      expect.anything(),
    )
  },
})

export const Variants = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle variant="default">Default</Toggle>
      <Toggle variant="outline">Outline</Toggle>
    </div>
  ),
  play: async ({ canvas }) => {
    const outline = canvas.getByRole("button", { name: "Outline" })
    await userEvent.click(outline)
    await expect(outline).toHaveAttribute("aria-pressed", "true")
  },
})

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm">Small</Toggle>
      <Toggle size="default">Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </div>
  ),
  play: async ({ canvas }) => {
    const large = canvas.getByRole("button", { name: "Large" })
    await userEvent.click(large)
    await expect(large).toHaveAttribute("aria-pressed", "true")
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" })
    await expect(toggle).toBeDisabled()
  },
})
