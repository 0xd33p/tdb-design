import { useState } from "react"
import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { Button } from "./button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "./button-group"
import { Input } from "./input"

const meta = preview.meta({
  component: ButtonGroup,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Preview</Button>
      <Button variant="outline">Save draft</Button>
      <Button>Publish</Button>
    </ButtonGroup>
  ),
})

export const WithText = meta.story({
  render: () => (
    <ButtonGroup className="w-full max-w-sm">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input aria-label="Workspace URL" placeholder="acme.dev" />
      <Button variant="outline">Copy</Button>
    </ButtonGroup>
  ),
})

export const WithSeparator = meta.story({
  render: () => (
    <ButtonGroup>
      <ButtonGroupText>Status</ButtonGroupText>
      <ButtonGroupSeparator />
      <Button variant="outline">Active</Button>
      <Button variant="outline">Paused</Button>
      <Button variant="outline">Archived</Button>
    </ButtonGroup>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Export PDF</Button>
      <Button variant="outline">Export CSV</Button>
      <Button variant="outline">Export JSON</Button>
    </ButtonGroup>
  ),
})

function ViewSwitcher() {
  const [view, setView] = useState<"day" | "week" | "month">("day")
  const labels = {
    day: "Daily view",
    week: "Weekly view",
    month: "Monthly view",
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <ButtonGroup>
        {(["day", "week", "month"] as const).map((option) => (
          <Button
            key={option}
            variant={view === option ? "default" : "outline"}
            aria-pressed={view === option}
            onClick={() => setView(option)}
          >
            {option[0].toUpperCase() + option.slice(1)}
          </Button>
        ))}
      </ButtonGroup>
      <p className="text-sm text-muted-foreground">{labels[view]}</p>
    </div>
  )
}

export const Interactive = meta.story({
  render: () => <ViewSwitcher />,
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Daily view")).toBeVisible()

    await userEvent.click(canvas.getByRole("button", { name: "Week" }))

    expect(canvas.getByText("Weekly view")).toBeVisible()
    expect(canvas.getByRole("button", { name: "Week" })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  },
})
