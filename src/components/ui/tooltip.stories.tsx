import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"

import { Button } from "./button"
import { Kbd } from "./kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip"

const meta = preview.meta({
  component: Tooltip,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger render={<Button variant="outline" />}>
          Save draft
        </TooltipTrigger>
        <TooltipContent>Save changes without publishing</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Save draft" }))
    const content = await screen.findByText("Save changes without publishing")
    await waitFor(() => expect(content).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
  },
})

export const Open = meta.story({
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger render={<Button variant="outline" />}>
          Save draft
        </TooltipTrigger>
        <TooltipContent>Save changes without publishing</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
})

export const WithShortcut = meta.story({
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger render={<Button variant="outline" />}>
          Search
        </TooltipTrigger>
        <TooltipContent side="bottom">
          Quick search <Kbd>⌘K</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
})
