import preview from "../../../.storybook/preview"
import { fn, expect, userEvent } from "storybook/test"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "./input-otp"

const handleChange = fn()

const meta = preview.meta({
  component: InputOTP,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <InputOTP
      maxLength={6}
      pattern={REGEXP_ONLY_DIGITS}
      aria-label="Verification code"
      containerClassName="gap-2"
      onChange={handleChange}
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Verification code" })
    await userEvent.type(input, "123456")
    await expect(input).toHaveValue("123456")
    await expect(canvas.getByText("1")).toBeVisible()
    await expect(canvas.getByText("6")).toBeVisible()
    await expect(handleChange).toHaveBeenLastCalledWith("123456")
  },
})

export const Disabled = meta.story({
  render: () => (
    <InputOTP
      maxLength={6}
      pattern={REGEXP_ONLY_DIGITS}
      aria-label="Verification code"
      containerClassName="gap-2"
      disabled
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Verification code" })
    await expect(input).toBeDisabled()
  },
})
