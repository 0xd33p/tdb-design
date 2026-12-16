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
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer"

const meta = preview.meta({
  component: Drawer,
  parameters: { layout: "centered" },
})

function NotificationDrawer(props: ComponentProps<typeof Drawer>) {
  return (
    <Drawer {...props} showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open notifications
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Choose which updates you want to receive.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-2 overflow-y-auto px-4 py-3 text-sm">
          <div className="rounded-2xl border p-3">Mentions and replies</div>
          <div className="rounded-2xl border p-3">Project invitations</div>
          <div className="rounded-2xl border p-3">Weekly digest</div>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <NotificationDrawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Open notifications" }),
    )
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await waitFor(() => expect(screen.getByText("Notifications")).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByText("Choose which updates you want to receive."),
      ).toBeVisible(),
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Done" }))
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
  render: (args) => <NotificationDrawer {...args} />,
})

export const RightSide = meta.story({
  name: "Right side",
  args: {
    defaultOpen: true,
    swipeDirection: "right",
  },
  render: (args) => <NotificationDrawer {...args} />,
})

export const LeftSide = meta.story({
  name: "Left side",
  args: {
    defaultOpen: true,
    swipeDirection: "left",
  },
  render: (args) => <NotificationDrawer {...args} />,
})
