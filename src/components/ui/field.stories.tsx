import preview from "../../../.storybook/preview"
import { expect, userEvent } from "storybook/test"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "./field"
import { Input } from "./input"

const meta = preview.meta({
  component: Field,
  parameters: { layout: "centered" },
  args: {
    orientation: "vertical",
  },
})

export const Default = meta.story({
  render: () => (
    <div className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" type="email" placeholder="you@example.com" />
        <FieldDescription>We will never share your email.</FieldDescription>
      </Field>
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Email")
    await userEvent.type(input, "ada@example.com")
    await expect(input).toHaveValue("ada@example.com")
    await expect(
      canvas.getByText("We will never share your email."),
    ).toBeVisible()
  },
})

export const Invalid = meta.story({
  render: () => (
    <div className="w-full max-w-sm">
      <Field data-invalid="true">
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" aria-invalid defaultValue="ada" />
        <FieldError errors={[{ message: "Username is already taken." }]} />
      </Field>
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Username")
    await expect(input).toHaveAttribute("aria-invalid", "true")
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Username is already taken.",
    )
  },
})

export const WithFieldSet = meta.story({
  render: () => (
    <div className="w-full max-w-sm">
      <FieldSet>
        <FieldLegend>Profile</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="first-name">First name</FieldLabel>
            <Input id="first-name" placeholder="Ada" />
          </Field>
          <Field>
            <FieldLabel htmlFor="last-name">Last name</FieldLabel>
            <Input id="last-name" placeholder="Lovelace" />
          </Field>
        </FieldGroup>
        <FieldSeparator>Or</FieldSeparator>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="handle">Username</FieldLabel>
            <Input id="handle" placeholder="ada" />
            <FieldDescription>
              This will be your public display name.
            </FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("First name")
    await userEvent.type(input, "Ada")
    await expect(input).toHaveValue("Ada")
    await expect(canvas.getByText("Profile")).toBeVisible()
    await expect(canvas.getByText("Or")).toBeVisible()
  },
})
