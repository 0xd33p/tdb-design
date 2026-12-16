import preview from "../../../.storybook/preview"
import { expect, userEvent } from "storybook/test"
import { Input } from "./input"
import { Label } from "./label"

const meta = preview.meta({
  component: Input,
  parameters: { layout: "centered" },
  args: {
    placeholder: "you@example.com",
    className: "w-64",
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByPlaceholderText("you@example.com")
    await userEvent.type(input, "ada@example.com")
    await expect(input).toHaveValue("ada@example.com")
  },
})

export const WithLabel = meta.story({
  render: (args) => (
    <div className="grid w-64 gap-2">
      <Label htmlFor="email">Email</Label>
      <Input {...args} id="email" />
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Email")
    await userEvent.type(input, "ada@example.com")
    await expect(input).toHaveValue("ada@example.com")
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByPlaceholderText("you@example.com")
    await expect(input).toBeDisabled()
  },
})

export const Invalid = meta.story({
  args: {
    "aria-invalid": true,
    defaultValue: "not-an-email",
  },
  play: async ({ canvas }) => {
    const input = canvas.getByPlaceholderText("you@example.com")
    await expect(input).toHaveAttribute("aria-invalid", "true")
    await userEvent.clear(input)
    await userEvent.type(input, "ada@example.com")
    await expect(input).toHaveValue("ada@example.com")
  },
})

export const FileInput = meta.story({
  render: () => (
    <div className="grid w-64 gap-2">
      <Label htmlFor="resume">Resume</Label>
      <Input id="resume" type="file" accept=".pdf" />
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Resume") as HTMLInputElement
    const file = new File(["resume"], "resume.pdf", {
      type: "application/pdf",
    })
    await userEvent.upload(input, file)
    await expect(input.files?.length).toBe(1)
    await expect(input).toHaveAttribute("type", "file")
  },
})
