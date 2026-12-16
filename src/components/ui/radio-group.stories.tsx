import preview from "../../../.storybook/preview"
import { fn, expect, userEvent } from "storybook/test"
import { Label } from "./label"
import { RadioGroup, RadioGroupItem } from "./radio-group"

const meta = preview.meta({
  component: RadioGroup,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Payment method",
  },
})

export const Selected = meta.story({
  args: {
    defaultValue: "card",
    onValueChange: fn(),
  },
  render: (args) => (
    <RadioGroup {...args}>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="card" id="payment-card" />
        <Label htmlFor="payment-card">Credit card</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="bank" id="payment-bank" />
        <Label htmlFor="payment-bank">Bank transfer</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="cash" id="payment-cash" />
        <Label htmlFor="payment-cash">Cash</Label>
      </div>
    </RadioGroup>
  ),
  play: async ({ canvas, args }) => {
    const card = canvas.getByRole("radio", { name: "Credit card" })
    const bank = canvas.getByRole("radio", { name: "Bank transfer" })
    await expect(card).toHaveAttribute("aria-checked", "true")
    await userEvent.click(bank)
    await expect(bank).toHaveAttribute("aria-checked", "true")
    await expect(card).toHaveAttribute("aria-checked", "false")
    await expect(args.onValueChange).toHaveBeenCalledWith(
      "bank",
      expect.anything(),
    )
  },
})

export const DisabledItem = meta.story({
  args: {
    defaultValue: "card",
  },
  render: (args) => (
    <RadioGroup {...args}>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="card" id="disabled-card" />
        <Label htmlFor="disabled-card">Credit card</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="bank" id="disabled-bank" />
        <Label htmlFor="disabled-bank">Bank transfer</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="voucher" id="disabled-voucher" disabled />
        <Label htmlFor="disabled-voucher">Gift voucher</Label>
      </div>
    </RadioGroup>
  ),
  play: async ({ canvas }) => {
    const voucher = canvas.getByRole("radio", { name: "Gift voucher" })
    await expect(voucher).toHaveAttribute("aria-disabled", "true")
    const bank = canvas.getByRole("radio", { name: "Bank transfer" })
    await userEvent.click(bank)
    await expect(bank).toHaveAttribute("aria-checked", "true")
  },
})
