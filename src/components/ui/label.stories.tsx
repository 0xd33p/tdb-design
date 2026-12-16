import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { Input } from "./input"
import { Label } from "./label"

const meta = preview.meta({
  component: Label,
  parameters: { layout: "centered" },
  args: {
    children: "Email address",
  },
})

export const Default = meta.story()

export const WithInput = meta.story({
  render: (args) => (
    <div className="grid w-72 gap-2">
      <Label {...args} htmlFor="email" />
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText("Email address")
    const input = canvas.getByLabelText("Email address")
    await userEvent.click(label)
    await expect(input).toHaveFocus()
    await userEvent.type(input, "ada@example.com")
    await expect(input).toHaveValue("ada@example.com")
  },
})

export const Disabled = meta.story({
  render: (args) => (
    <div className="group grid w-72 gap-2" data-disabled="true">
      <Label {...args} htmlFor="disabled-email" />
      <Input
        id="disabled-email"
        type="email"
        disabled
        placeholder="you@example.com"
      />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Email address")).toBeDisabled()
  },
})
