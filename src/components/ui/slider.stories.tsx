import preview from "../../../.storybook/preview"
import { expect, userEvent } from "storybook/test"
import { Field, FieldDescription, FieldLabel } from "./field"
import { Slider } from "./slider"

const meta = preview.meta({
  component: Slider,
  parameters: { layout: "centered" },
  args: {
    className: "w-64",
    defaultValue: 50,
  },
})

export const Default = meta.story({
  render: (args) => (
    <div className="grid w-64 gap-2">
      <span id="volume-label">Volume</span>
      <Slider {...args} aria-labelledby="volume-label" />
    </div>
  ),
  play: async ({ canvas }) => {
    const thumb = canvas.getByRole("slider", { name: "Volume" })
    await expect(thumb).toHaveAttribute("aria-valuenow", "50")
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumb).toHaveAttribute("aria-valuenow", "51")
  },
})

export const SliderRange = meta.story({
  args: {
    defaultValue: [25, 75],
  },
  render: (args) => (
    <div className="grid w-64 gap-2">
      <span id="price-label">Price range</span>
      <Slider {...args} aria-labelledby="price-label" />
    </div>
  ),
  play: async ({ canvas }) => {
    const thumbs = canvas.getAllByRole("slider", { name: "Price range" })
    await expect(thumbs).toHaveLength(2)
    await expect(thumbs[0]).toHaveAttribute("aria-valuenow", "25")
    await expect(thumbs[1]).toHaveAttribute("aria-valuenow", "75")
    thumbs[0].focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumbs[0]).toHaveAttribute("aria-valuenow", "26")
  },
})

export const Disabled = meta.story({
  args: {
    defaultValue: 40,
    disabled: true,
  },
  render: (args) => (
    <div className="grid w-64 gap-2">
      <span id="disabled-volume-label">Volume</span>
      <Slider {...args} aria-labelledby="disabled-volume-label" />
    </div>
  ),
  play: async ({ canvas }) => {
    const thumb = canvas.getByRole("slider", { name: "Volume" })
    await expect(thumb).toBeDisabled()
  },
})

export const WithLabelAndValue = meta.story({
  args: {
    defaultValue: 60,
  },
  render: (args) => (
    <Field className="w-64">
      <div className="flex items-center justify-between">
        <FieldLabel id="brightness-label">Brightness</FieldLabel>
        <span className="text-sm text-muted-foreground">60%</span>
      </div>
      <Slider {...args} aria-labelledby="brightness-label" />
      <FieldDescription>Adjust the screen brightness.</FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    const thumb = canvas.getByRole("slider", { name: "Brightness" })
    await expect(thumb).toHaveAttribute("aria-valuenow", "60")
    await expect(
      canvas.getByText("Adjust the screen brightness."),
    ).toBeVisible()
  },
})
