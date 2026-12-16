import type { ComponentProps } from "react"
import preview from "../../../.storybook/preview"
import {
  expect,
  fn,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from "storybook/test"

import { Button } from "./button"
import { Input } from "./input"
import { Label } from "./label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover"

const meta = preview.meta({
  component: Popover,
  parameters: { layout: "centered" },
})

type WorkspacePopoverProps = Pick<
  ComponentProps<typeof Popover>,
  "defaultOpen" | "onOpenChange"
>

function WorkspacePopover(props: WorkspacePopoverProps) {
  return (
    <Popover {...props}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open workspace menu
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Workspace settings</PopoverTitle>
          <PopoverDescription>
            Manage your workspace preferences.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-2 text-sm">
          <p className="text-muted-foreground">
            Changes apply to every project in this workspace.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <WorkspacePopover {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Open workspace menu" }),
    )
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Workspace settings" }),
      ).toBeVisible(),
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.keyboard("{Escape}")
    await waitForElementToBeRemoved(() => screen.queryByRole("dialog"), {
      timeout: 3000,
    })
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
  render: (args) => <WorkspacePopover {...args} />,
})

export const WithForm = meta.story({
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Edit contact email
      </PopoverTrigger>
      <PopoverContent align="end">
        <PopoverHeader>
          <PopoverTitle>Contact email</PopoverTitle>
          <PopoverDescription>
            Receive billing receipts and security alerts at this address.
          </PopoverDescription>
        </PopoverHeader>
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="contact-email">Email address</Label>
            <Input
              id="contact-email"
              type="email"
              defaultValue="jane@example.com"
            />
          </div>
          <Button type="submit" size="sm" className="self-end">
            Update email
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  ),
})
