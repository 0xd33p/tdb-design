import { expect, screen, waitFor } from "storybook/test"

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

    const source = canvas.getByText("Plan Q3 roadmap review")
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

export const CreateIssue = meta.story({
  name: "Create issue",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add issue to In Progress" }),
    )
    await waitFor(() => {
      expect(
        screen.getByRole("dialog", { name: "Create issue" }),
      ).toBeVisible()
    })
    expect(
      screen.getByRole("button", { name: "In Progress", expanded: false }),
    ).toBeVisible()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Ship create issue flow",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Create issue" }),
      ).toBeNull()
    })
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Ship create issue flow")
    })
    expect(canvas.getByText("DIN-122")).toBeVisible()
    expect(
      canvas.getByRole("combobox", { name: "Filter issues by status" }),
    ).toHaveTextContent("All issues")
  },
})

export const DeleteSelected = meta.story({
  name: "Delete selected",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Select DIN-118" }),
    )
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Select DIN-121" }),
    )
    expect(await canvas.findByText("2 issues selected")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }))
    await waitFor(() => {
      expect(canvas.queryByText("2 issues selected")).toBeNull()
    })
    expect(
      canvas.getByRole("combobox", { name: "Filter issues by status" }),
    ).toBeVisible()
    expect(canvas.queryByText("Audit empty states across settings")).toBeNull()
    expect(canvas.queryByText("Improve keyboard shortcuts help")).toBeNull()
  },
})

export const FilterByStatus = meta.story({
  name: "Filter by status",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    const statusCategory = await screen.findByRole("button", {
      name: "Status",
    })
    await waitFor(() => expect(statusCategory).toBeVisible())
    await userEvent.click(statusCategory)
    const inProgressOption = await screen.findByRole("button", {
      name: /^In Progress/,
    })
    await waitFor(() => expect(inProgressOption).toBeVisible())
    await userEvent.click(inProgressOption)
    await waitFor(() => {
      expect(canvas.queryByRole("region", { name: "Backlog" })).toBeNull()
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toBeVisible()
    })
    expect(
      canvas.getByRole("combobox", { name: "Filter issues by status" }),
    ).toHaveTextContent("In Progress")
    expect(canvas.queryByText("Plan Q3 roadmap review")).toBeNull()
    await userEvent.click(
      canvas.getByRole("combobox", { name: "Filter issues by status" }),
    )
    await userEvent.click(
      await screen.findByRole("option", { name: "All issues" }),
    )
    await waitFor(() => {
      expect(canvas.getByRole("region", { name: "Backlog" })).toBeVisible()
    })
    expect(canvas.getByRole("region", { name: "Todo" })).toBeVisible()
  },
})
