import preview from "../../../.storybook/preview"
import { fn, expect, userEvent } from "storybook/test"
import { Switch } from "./switch"

const meta = preview.meta({
  component: Switch,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Notifications",
  },
})

export const Off = meta.story({
  args: {
    onCheckedChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole("switch", { name: "Notifications" })
    await expect(toggle).toHaveAttribute("aria-checked", "false")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-checked", "true")
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
  },
})

export const On = meta.story({
  args: {
    defaultChecked: true,
    onCheckedChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole("switch", { name: "Notifications" })
    await expect(toggle).toHaveAttribute("aria-checked", "true")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-checked", "false")
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      false,
      expect.anything(),
    )
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
    defaultChecked: true,
  },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Notifications" })
    await expect(toggle).toHaveAttribute("aria-disabled", "true")
    await expect(toggle).toHaveAttribute("aria-checked", "true")
  },
})
