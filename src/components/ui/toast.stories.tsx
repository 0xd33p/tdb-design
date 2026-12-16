import { useState } from "react"
import preview from "../../../.storybook/preview"
import {
  expect,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from "storybook/test"

import { Button } from "./button"
import { Toaster, createToastManager } from "./toast"

const meta = preview.meta({
  component: Toaster,
  parameters: { layout: "centered" },
  args: {
    timeout: 0,
  },
})

type ToastKind = "success" | "error" | "info" | "warning" | "loading"

type ToastDemoProps = {
  title: string
  description?: string
  type?: ToastKind
  actionLabel?: string
  timeout?: number
  buttonLabel?: string
}

function ToastDemo({
  title,
  description,
  type,
  actionLabel,
  timeout = 0,
  buttonLabel = "Show toast",
}: ToastDemoProps) {
  const [manager] = useState(() => createToastManager())
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  function showToast() {
    manager.add({
      title,
      description,
      type,
      actionProps: actionLabel
        ? {
            children: actionLabel,
            onClick: () => setActionMessage(`${actionLabel} selected`),
          }
        : undefined,
    })
  }

  return (
    <Toaster toastManager={manager} timeout={timeout}>
      <div className="flex flex-col items-center gap-3">
        <Button variant="outline" onClick={showToast}>
          {buttonLabel}
        </Button>
        {actionMessage ? (
          <p role="status" className="text-sm text-muted-foreground">
            {actionMessage}
          </p>
        ) : null}
      </div>
    </Toaster>
  )
}

export const Default = meta.story({
  render: (args) => (
    <ToastDemo
      timeout={args.timeout}
      title="Draft saved"
      description="Your changes are stored in the cloud."
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }))
    const title = await screen.findByText("Draft saved")
    await waitFor(() => expect(title).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByText("Your changes are stored in the cloud."),
      ).toBeVisible(),
    )
  },
})

export const WithAction = meta.story({
  name: "With action",
  render: (args) => (
    <ToastDemo
      timeout={args.timeout}
      title="Invitation sent"
      description="Maya will receive an email shortly."
      actionLabel="Undo"
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }))
    const title = await screen.findByText("Invitation sent")
    await waitFor(() => expect(title).toBeVisible())
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Undo" })).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Undo" }))
    await waitFor(() => expect(screen.getByText("Undo selected")).toBeVisible())
  },
})

export const Success = meta.story({
  render: (args) => (
    <ToastDemo
      timeout={args.timeout}
      type="success"
      title="Changes published"
      description="Your landing page is now live."
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }))
    const title = await screen.findByText("Changes published")
    await waitFor(() => expect(title).toBeVisible())
    await waitFor(() =>
      expect(screen.getByText("Your landing page is now live.")).toBeVisible(),
    )
  },
})

export const ErrorState = meta.story({
  name: "Error",
  render: (args) => (
    <ToastDemo
      timeout={args.timeout}
      type="error"
      title="Upload failed"
      description="The file exceeds the 50 MB limit."
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }))
    const title = await screen.findByText("Upload failed")
    await waitFor(() => expect(title).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByText("The file exceeds the 50 MB limit."),
      ).toBeVisible(),
    )
  },
})

export const Dismissible = meta.story({
  render: (args) => (
    <ToastDemo
      timeout={args.timeout}
      title="Session expiring"
      description="You will be signed out in five minutes."
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }))
    const title = await screen.findByText("Session expiring")
    await waitFor(() => expect(title).toBeVisible())
    await userEvent.click(screen.getByLabelText("Close toast"))
    await waitForElementToBeRemoved(
      () => screen.queryByText("Session expiring"),
      { timeout: 3000 },
    )
  },
})
