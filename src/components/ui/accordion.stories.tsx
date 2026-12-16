import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion"

const faqItems = [
  {
    value: "teammates",
    question: "How do I invite teammates?",
    answer:
      "Open workspace settings and share an invite link. Teammates join with the role you choose and can be removed at any time.",
  },
  {
    value: "plan",
    question: "Can I change my plan later?",
    answer:
      "Yes. Upgrades take effect immediately and downgrades apply at the start of your next billing cycle.",
  },
  {
    value: "billing",
    question: "How is usage billed?",
    answer:
      "Usage is billed monthly based on active seats and API requests. You receive an invoice on the first day of each month.",
  },
  {
    value: "cancel",
    question: "How do I cancel my subscription?",
    answer:
      "Cancel from the billing page at any time. Your workspace stays active until the end of the paid period.",
  },
]

const meta = preview.meta({
  component: Accordion,
  parameters: { layout: "centered" },
  render: (args) => (
    <div className="w-full max-w-md">
      <Accordion {...args}>
        {faqItems.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  ),
})

export const Default = meta.story({
  args: {
    defaultValue: ["teammates"],
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const teammates = canvas.getByRole("button", {
      name: /how do i invite teammates/i,
    })
    const billing = canvas.getByRole("button", {
      name: /how is usage billed/i,
    })

    expect(teammates).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByText(/open workspace settings/i)).toBeVisible()

    await userEvent.click(billing)

    expect(teammates).toHaveAttribute("aria-expanded", "false")
    expect(billing).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByText(/usage is billed monthly/i)).toBeVisible()
    await waitFor(() =>
      expect(
        canvas.queryByText(/open workspace settings/i),
      ).not.toBeInTheDocument(),
    )
    expect(args.onValueChange).toHaveBeenCalledWith(
      ["billing"],
      expect.anything(),
    )
  },
})

export const Multiple = meta.story({
  args: {
    multiple: true,
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const teammates = canvas.getByRole("button", {
      name: /how do i invite teammates/i,
    })
    const plan = canvas.getByRole("button", {
      name: /can i change my plan later/i,
    })

    expect(
      canvas.queryByText(/open workspace settings/i),
    ).not.toBeInTheDocument()

    await userEvent.click(teammates)
    await userEvent.click(plan)

    expect(teammates).toHaveAttribute("aria-expanded", "true")
    expect(plan).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByText(/open workspace settings/i)).toBeVisible()
    expect(canvas.getByText(/upgrades take effect immediately/i)).toBeVisible()
    expect(args.onValueChange).toHaveBeenCalledWith(
      ["teammates"],
      expect.anything(),
    )
    expect(args.onValueChange).toHaveBeenCalledWith(
      ["teammates", "plan"],
      expect.anything(),
    )

    await userEvent.click(teammates)

    expect(teammates).toHaveAttribute("aria-expanded", "false")
    expect(plan).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByText(/upgrades take effect immediately/i)).toBeVisible()
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("button", { name: /how do i invite teammates/i }),
    ).toBeDisabled()
    expect(
      canvas.queryByText(/open workspace settings/i),
    ).not.toBeInTheDocument()
  },
})
