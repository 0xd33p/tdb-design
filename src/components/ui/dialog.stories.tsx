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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog"

const meta = preview.meta({
  component: Dialog,
  parameters: { layout: "centered" },
})

type EditProfileDialogProps = Pick<
  ComponentProps<typeof Dialog>,
  "defaultOpen" | "onOpenChange"
>

function EditProfileDialog(props: EditProfileDialogProps) {
  return (
    <Dialog {...props}>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Update your display name and public handle.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>Profile changes sync across all your workspaces.</p>
          <p>Your handle appears on comments and shared documents.</p>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <EditProfileDialog {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }))
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(
      screen.getByRole("heading", { name: "Edit profile" }),
    ).toBeVisible()
    await expect(
      screen.getByText("Update your display name and public handle."),
    ).toBeVisible()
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
  render: (args) => <EditProfileDialog {...args} />,
})

export const WithFooterClose = meta.story({
  name: "With footer close",
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Invite teammate
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Invite a teammate</DialogTitle>
          <DialogDescription>
            They will receive an email with a link to join this workspace.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-2xl border p-3 text-sm">
          <p className="font-medium">maya@example.com</p>
          <p className="text-muted-foreground">
            Can edit projects and invite others
          </p>
        </div>
        <DialogFooter showCloseButton>
          <Button>Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
})

export const WithoutCloseButton = meta.story({
  name: "Without close button",
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Rename workspace
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Rename workspace</DialogTitle>
          <DialogDescription>
            Choose a clear name that your team will recognize.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-2xl border p-3 text-sm">Acme Design Team</div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Save name</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
})
