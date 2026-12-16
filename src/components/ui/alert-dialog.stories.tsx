import type { ComponentProps } from "react"
import preview from "../../../.storybook/preview"
import {
  expect,
  fn,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from "storybook/test"

import { CircleAlertIcon } from "lucide-react"
import { Button } from "./button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog"

const meta = preview.meta({
  component: AlertDialog,
  parameters: { layout: "centered" },
})

type ArchiveDialogProps = Pick<
  ComponentProps<typeof AlertDialog>,
  "defaultOpen" | "onOpenChange"
>

function ArchiveDialog(props: ArchiveDialogProps) {
  return (
    <AlertDialog {...props}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Archive project
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive this project?</AlertDialogTitle>
          <AlertDialogDescription>
            The workspace becomes read-only and team members lose edit access.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Archive</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <ArchiveDialog {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Archive project" }),
    )
    const dialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await waitFor(() =>
      expect(screen.getByText("Archive this project?")).toBeVisible(),
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitForElementToBeRemoved(() => screen.queryByRole("alertdialog"), {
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
  render: (args) => <ArchiveDialog {...args} />,
})

export const WithMedia = meta.story({
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Enable maintenance mode
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <CircleAlertIcon strokeWidth={2} />
          </AlertDialogMedia>
          <AlertDialogTitle>Enable maintenance mode?</AlertDialogTitle>
          <AlertDialogDescription>
            Visitors will see a maintenance page until you turn it off.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Enable</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
})

export const DestructiveSmall = meta.story({
  name: "Destructive small",
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete account
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete account?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently removes your profile, projects, and billing
            history.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep account</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
})
