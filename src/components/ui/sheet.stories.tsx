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
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet"

const meta = preview.meta({
  component: Sheet,
  parameters: { layout: "centered" },
})

type ActivitySheetProps = ComponentProps<typeof Sheet> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
  title?: string
  description?: string
}

function ActivitySheet({
  side,
  showCloseButton,
  title = "Activity",
  description = "Recent changes across your workspace.",
  ...props
}: ActivitySheetProps) {
  return (
    <Sheet {...props}>
      <SheetTrigger render={<Button variant="outline" />}>
        Open activity
      </SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-3 px-6 py-4 text-sm">
          <div className="rounded-2xl border p-3">
            <p className="font-medium">Maya updated the launch checklist</p>
            <p className="text-muted-foreground">12 minutes ago</p>
          </div>
          <div className="rounded-2xl border p-3">
            <p className="font-medium">Alex commented on the pricing draft</p>
            <p className="text-muted-foreground">48 minutes ago</p>
          </div>
          <div className="rounded-2xl border p-3">
            <p className="font-medium">Jordan published the release notes</p>
            <p className="text-muted-foreground">2 hours ago</p>
          </div>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
          <Button>Save changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <ActivitySheet {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open activity" }))
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "Activity" })).toBeVisible(),
    )
    await waitFor(() =>
      expect(
        screen.getByText("Recent changes across your workspace."),
      ).toBeVisible(),
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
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
  render: (args) => <ActivitySheet {...args} />,
})

export const LeftSide = meta.story({
  name: "Left side",
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <ActivitySheet
      {...args}
      side="left"
      title="Navigation"
      description="Jump to projects, saved views, and team spaces."
    />
  ),
})

export const TopSide = meta.story({
  name: "Top side",
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <ActivitySheet
      {...args}
      side="top"
      title="Quick actions"
      description="Create an issue, start a document, or invite a teammate."
    />
  ),
})

export const BottomSide = meta.story({
  name: "Bottom side",
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <ActivitySheet
      {...args}
      side="bottom"
      title="Share document"
      description="Choose who can view or edit this document."
    />
  ),
})

export const WithoutCloseButton = meta.story({
  name: "Without close button",
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <ActivitySheet
      {...args}
      showCloseButton={false}
      title="Send feedback"
      description="Tell us what worked well and what could be clearer."
    />
  ),
})
