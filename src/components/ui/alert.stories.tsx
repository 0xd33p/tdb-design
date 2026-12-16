import { useState } from "react"
import { CircleAlertIcon, InfoIcon } from "lucide-react"
import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert"
import { Button } from "./button"

const meta = preview.meta({
  component: Alert,
  parameters: { layout: "centered" },
  args: {
    variant: "default",
  },
})

export const Default = meta.story({
  render: (args) => (
    <Alert {...args} className="w-96">
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        You can add components to your app using the CLI.
      </AlertDescription>
    </Alert>
  ),
})

export const Destructive = meta.story({
  args: { variant: "destructive" },
  render: (args) => (
    <Alert {...args} className="w-96">
      <CircleAlertIcon strokeWidth={2} />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Update your billing details and try again.
      </AlertDescription>
    </Alert>
  ),
})

export const WithIcon = meta.story({
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon strokeWidth={2} />
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The service will be read-only on Sunday from 02:00 to 04:00 UTC.
      </AlertDescription>
    </Alert>
  ),
})

function DismissibleAlert() {
  const [dismissed, setDismissed] = useState(false)

  return (
    <div className="w-96">
      {dismissed ? (
        <p className="text-sm text-muted-foreground">Alert dismissed.</p>
      ) : (
        <Alert>
          <AlertTitle>Update available</AlertTitle>
          <AlertDescription>
            A new version is ready to install.
          </AlertDescription>
          <AlertAction>
            <Button
              size="xs"
              variant="outline"
              onClick={() => setDismissed(true)}
            >
              Dismiss
            </Button>
          </AlertAction>
        </Alert>
      )}
    </div>
  )
}

export const WithAction = meta.story({
  render: () => <DismissibleAlert />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("alert")).toBeInTheDocument()
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }))
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument()
    await expect(canvas.getByText("Alert dismissed.")).toBeVisible()
  },
})
