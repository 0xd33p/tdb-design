import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { Label } from "./label"
import { Textarea } from "./textarea"

const meta = preview.meta({
  component: Textarea,
  parameters: { layout: "centered" },
  args: {
    placeholder: "Write a message…",
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox")
    await userEvent.type(textarea, "Hello there")
    await expect(textarea).toHaveValue("Hello there")
  },
})

export const WithLabel = meta.story({
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="feedback">Feedback</Label>
      <Textarea {...args} id="feedback" placeholder="Tell us what you think" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText("Feedback")
    const textarea = canvas.getByLabelText("Feedback")
    await userEvent.click(label)
    await expect(textarea).toHaveFocus()
    await userEvent.type(textarea, "Great product")
    await expect(textarea).toHaveValue("Great product")
  },
})

export const Disabled = meta.story({
  args: { disabled: true, placeholder: "This field is disabled" },
  render: (args) => <Textarea {...args} className="w-80" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toBeDisabled()
  },
})

export const Invalid = meta.story({
  args: {
    "aria-invalid": true,
    defaultValue: "Not an email address",
  },
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="invalid-email">Email</Label>
      <Textarea
        {...args}
        id="invalid-email"
        aria-describedby="invalid-email-error"
      />
      <p id="invalid-email-error" className="text-sm text-destructive">
        Enter a valid email address.
      </p>
    </div>
  ),
  play: async ({ canvas }) => {
    const textarea = canvas.getByLabelText("Email")
    await expect(textarea).toHaveAttribute("aria-invalid", "true")
    await expect(canvas.getByText("Enter a valid email address.")).toBeVisible()
  },
})
