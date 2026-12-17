import { expect, fn, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import { dragWithMouse } from "../../../.storybook/pointer-drag"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { IssueList } from "./issue-list"
import type { IssueListItem } from "./types"

const statuses: IssueOption[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

const priorities: IssueOption[] = [
  { value: "none", label: "No priority" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
]

const labelOptions: IssueOption[] = [
  { value: "feature", label: "Feature", color: "accent" },
  { value: "bug", label: "Bug", color: "danger" },
  { value: "improvement", label: "Improvement", color: "muted" },
]

const issues: IssueListItem[] = [
  {
    id: "DIN-112",
    key: "DIN-112",
    title: "Plan Q3 roadmap review",
    status: "backlog",
    priority: "medium",
    assignee: "luyen-bui",
    labels: ["feature"],
    dueDate: "Dec 22",
  },
  {
    id: "DIN-118",
    key: "DIN-118",
    title: "Audit empty states across settings",
    status: "backlog",
    priority: "low",
    assignee: null,
    labels: ["improvement"],
  },
  {
    id: "DIN-104",
    key: "DIN-104",
    title: "Add issue filters to project view",
    status: "todo",
    priority: "high",
    assignee: "eddie-lake",
    labels: ["feature"],
    dueDate: "Dec 19",
  },
  {
    id: "DIN-101",
    key: "DIN-101",
    title: "Refine issue list drag interactions",
    status: "in-progress",
    priority: "urgent",
    assignee: "luyen-bui",
    labels: ["feature"],
    dueDate: "Dec 18",
  },
  {
    id: "DIN-096",
    key: "DIN-096",
    title: "Add reusable person avatars",
    status: "done",
    priority: "high",
    assignee: "emily-whalen",
    labels: ["feature"],
  },
]

const meta = preview.meta({
  title: "Component/Application/Issue List",
  component: IssueList,
  args: {
    issues,
    statuses,
    priorities,
    labelOptions,
    people: demoPeople,
    onIssuesChange: fn(),
    onStatusChange: fn(),
    onIssueOpen: fn(),
    onAddIssue: fn(),
    onSelectionChange: fn(),
    onDeleteIssues: fn(),
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Refine issue list drag interactions")
    expect(await canvas.findAllByAltText("Luyen Bui")).toHaveLength(2)
    await userEvent.click(
      canvas.getByRole("button", { name: "Add issue to Backlog" }),
    )
    await expect(args.onAddIssue).toHaveBeenCalledWith("backlog")
    expect(
      canvas.getByRole("checkbox", { name: "Select DIN-112" }),
    ).toBeVisible()
  },
})

export const SelectMultiple = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByRole("checkbox", { name: "Select DIN-112" })
    const second = canvas.getByRole("checkbox", { name: "Select DIN-104" })
    await userEvent.click(first)
    await userEvent.click(second)
    await expect(first).toBeChecked()
    await expect(second).toBeChecked()
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith([
      "DIN-112",
      "DIN-104",
    ])
    const selectionBar = await canvas.findByText("2 issues selected")
    expect(selectionBar.closest('[data-slot="selection-bar"]')).not.toBeNull()
    await userEvent.click(first)
    await expect(first).not.toBeChecked()
    await expect(second).toBeChecked()
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith(["DIN-104"])
    expect(await canvas.findByText("1 issue selected")).toBeVisible()
  },
})

export const DeleteSelected = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByRole("checkbox", { name: "Select DIN-112" })
    const second = canvas.getByRole("checkbox", { name: "Select DIN-104" })
    await userEvent.click(first)
    await userEvent.click(second)
    expect(await canvas.findByText("2 issues selected")).toBeVisible()
    await userEvent.click(
      canvas.getByRole("button", { name: "Clear selection" }),
    )
    await waitFor(() =>
      expect(canvas.queryByText("2 issues selected")).toBeNull(),
    )
    expect(first).not.toBeChecked()
    expect(second).not.toBeChecked()
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith([])
    await userEvent.click(first)
    await userEvent.click(second)
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }))
    await waitFor(() =>
      expect(canvas.queryByText("2 issues selected")).toBeNull(),
    )
    expect(canvas.queryByText("Plan Q3 roadmap review")).toBeNull()
    expect(canvas.queryByText("Add issue filters to project view")).toBeNull()
    await expect(args.onDeleteIssues).toHaveBeenCalledWith([
      expect.objectContaining({ id: "DIN-112" }),
      expect.objectContaining({ id: "DIN-104" }),
    ])
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith([])
    await expect(args.onIssuesChange).toHaveBeenCalled()
  },
})

export const CollapseGroup = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Collapse Backlog" })
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "false")
    expect(toggle).toHaveAccessibleName("Expand Backlog")
    expect(canvas.getByRole("region", { name: "Backlog" })).not.toHaveTextContent(
      "Plan Q3 roadmap review",
    )
    expect(canvas.getByRole("region", { name: "Todo" })).toHaveTextContent(
      "Add issue filters to project view",
    )
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
  },
})

export const WithoutAddAction = meta.story({
  render: (args) => <IssueList {...args} onAddIssue={undefined} />,
  play: async ({ canvas }) => {
    expect(
      canvas.queryByRole("button", { name: "Add issue to Backlog" }),
    ).toBeNull()
  },
})

export const Empty = meta.story({
  args: { issues: [] },
  play: async ({ canvas }) => {
    expect(canvas.getAllByText("No issues")).toHaveLength(statuses.length)
  },
})

export const MoveToStatus = meta.story({
  play: async ({ args, canvas }) => {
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
    await expect(args.onStatusChange).toHaveBeenCalledWith(
      expect.objectContaining({ id: "DIN-112", status: "in-progress" }),
      "in-progress",
    )
    await expect(args.onIssuesChange).toHaveBeenCalled()
  },
})

export const Reorder = meta.story({
  play: async ({ args, canvas }) => {
    const source = canvas.getByText("Plan Q3 roadmap review")
    const target = canvas
      .getByText("Audit empty states across settings")
      .closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      const firstRow = canvas
        .getByText("Audit empty states across settings")
        .closest("li")
      const secondRow = canvas.getByText("Plan Q3 roadmap review").closest("li")
      expect(firstRow).not.toBeNull()
      expect(secondRow).not.toBeNull()
      expect(
        firstRow &&
          secondRow &&
          firstRow.compareDocumentPosition(secondRow) &
            Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy()
    })
    await expect(args.onIssuesChange).toHaveBeenCalled()
    await expect(args.onStatusChange).not.toHaveBeenCalled()
  },
})

export const OpenIssue = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Plan Q3 roadmap review" }),
    )
    await expect(args.onIssueOpen).toHaveBeenCalledWith(
      expect.objectContaining({ id: "DIN-112" }),
    )
    await expect(
      canvas.getByRole("checkbox", { name: "Select DIN-112" }),
    ).not.toBeChecked()
  },
})
