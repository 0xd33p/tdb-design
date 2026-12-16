import type { ComponentProps } from "react"
import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"

import { Button } from "./button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible"

const meta = preview.meta({
  component: Collapsible,
  parameters: { layout: "centered" },
})

function CollapsibleDemo(props: ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible {...props} className="w-80 space-y-2">
      <CollapsibleTrigger render={<Button variant="outline" />}>
        Show release notes
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-2xl border p-4 text-sm">
        <p className="font-medium">Version 2.4</p>
        <p className="mt-1 text-muted-foreground">
          Faster sync, offline drafts, and a refreshed settings layout.
        </p>
      </CollapsibleContent>
    </Collapsible>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <CollapsibleDemo {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Show release notes" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await expect(await canvas.findByText("Version 2.4")).toBeVisible()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.click(trigger)
    await waitFor(() =>
      expect(canvas.queryByText("Version 2.4")).not.toBeInTheDocument(),
    )
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
  },
})

export const Open = meta.story({
  args: {
    defaultOpen: true,
  },
  render: (args) => <CollapsibleDemo {...args} />,
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  render: (args) => <CollapsibleDemo {...args} />,
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Show release notes" })
    await expect(trigger).toBeDisabled()
    await expect(canvas.queryByText("Version 2.4")).not.toBeInTheDocument()
  },
})
