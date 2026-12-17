import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { dragWithMouse } from "../../../.storybook/pointer-drag"
import { Issues01 } from "./issues-01"

const meta = preview.meta({
  title: "Block/Application/Issues",
  component: Issues01,
  parameters: {
    layout: "fullscreen",
  },
})

export const Issues01Page = meta.story({
  name: "Issues 01",
  render: () => <Issues01 />,
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("heading", { name: "Issues", level: 1 }),
    ).toBeVisible()
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Refine issue list drag interactions")

    const source = canvas.getByRole("button", {
      name: "Drag DIN-112 to change status",
    })
    const target = canvas
      .getByText("Refine issue list drag interactions")
      .closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Plan Q3 roadmap review")
    })
    expect(
      canvas.getByRole("region", { name: "Backlog" }),
    ).not.toHaveTextContent("Plan Q3 roadmap review")
  },
})
