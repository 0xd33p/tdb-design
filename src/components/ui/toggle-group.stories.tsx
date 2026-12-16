import preview from "../../../.storybook/preview"
import { fn, expect, userEvent } from "storybook/test"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"

const meta = preview.meta({
  component: ToggleGroup,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Text formatting",
  },
})

export const Single = meta.story({
  args: {
    defaultValue: ["bold"],
    onValueChange: fn(),
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, args }) => {
    const bold = canvas.getByRole("button", { name: "Bold" })
    const italic = canvas.getByRole("button", { name: "Italic" })
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(italic)
    await expect(italic).toHaveAttribute("aria-pressed", "true")
    await expect(bold).toHaveAttribute("aria-pressed", "false")
    await expect(args.onValueChange).toHaveBeenCalledWith(
      ["italic"],
      expect.anything(),
    )
  },
})

export const Multiple = meta.story({
  args: {
    multiple: true,
    defaultValue: ["bold"],
    onValueChange: fn(),
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, args }) => {
    const bold = canvas.getByRole("button", { name: "Bold" })
    const italic = canvas.getByRole("button", { name: "Italic" })
    await userEvent.click(italic)
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await expect(italic).toHaveAttribute("aria-pressed", "true")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      expect.arrayContaining(["bold", "italic"]),
      expect.anything(),
    )
  },
})

export const OutlineSizes = meta.story({
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <ToggleGroup
        variant="outline"
        size="sm"
        defaultValue={["small"]}
        aria-label="Small size"
      >
        <ToggleGroupItem value="small">Small</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup variant="outline" aria-label="Default size">
        <ToggleGroupItem value="default">Default</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        variant="outline"
        size="lg"
        defaultValue={["large"]}
        aria-label="Large size"
      >
        <ToggleGroupItem value="large">Large</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    const small = canvas.getByRole("button", { name: "Small" })
    const defaultSize = canvas.getByRole("button", { name: "Default" })
    const large = canvas.getByRole("button", { name: "Large" })
    await expect(small).toHaveAttribute("aria-pressed", "true")
    await expect(large).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(defaultSize)
    await expect(defaultSize).toHaveAttribute("aria-pressed", "true")
  },
})
