import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { IssueMetadata } from "./issue-metadata"
import type { IssueOption, IssuePerson } from "./types"

const statuses: IssueOption[] = [
  { value: "backlog", label: "Backlog" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

const priorities: IssueOption[] = [
  { value: "none", label: "No priority" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
]

const projects: IssueOption[] = [
  { value: "first-project", label: "First project" },
]

const labelOptions: IssueOption[] = [
  {
    value: "feature",
    label: "Feature",
    group: "Frequently used",
    color: "accent",
  },
  {
    value: "bug",
    label: "Bug",
    group: "Workspace labels",
    color: "danger",
  },
]

const people: IssuePerson[] = [
  { id: "luyen-bui", name: "Luyen Bui" },
  { id: "linear", name: "Linear", kind: "bot" },
]

const meta = preview.meta({
  title: "Component/Application/Issue Metadata",
  component: IssueMetadata,
  args: {
    status: "backlog",
    priority: "none",
    assignee: null,
    project: "",
    labels: [],
    dueDate: null,
    recurring: false,
    statuses,
    priorities,
    projects,
    labelOptions,
    people,
    teamName: "Acme team",
    onStatusChange: fn(),
    onPriorityChange: fn(),
    onAssigneeChange: fn(),
    onProjectChange: fn(),
    onLabelsChange: fn(),
    onDueDateChange: fn(),
    onRecurringChange: fn(),
    onAddSubIssue: fn(),
    onAddLink: fn(),
  },
})

export const Default = meta.story({
  args: { labels: ["feature"] },
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: "1 label" }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Backlog" }))
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Change status" }),
      "prog",
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "In Progress" }),
    )
    await expect(args.onStatusChange).toHaveBeenCalledWith("in-progress")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Change status" }),
      ).toBeNull(),
    )
  },
})

export const WithDueDate = meta.story({
  args: { dueDate: new Date("2026-02-10T12:00:00Z") },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /Clear due date/ }),
    )
    await expect(args.onDueDateChange).toHaveBeenCalledWith(null)
  },
})

export const SubIssueOptions = meta.story({
  args: {
    moreOptionsLabel: "Sub-issue options",
    onRecurringChange: undefined,
    onAddLink: undefined,
    onAddSubIssue: undefined,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Sub-issue options" }),
    )
    const menu = await screen.findByRole("menu")
    await expect(menu).toHaveTextContent("Set due date")
    await expect(menu).not.toHaveTextContent("Make recurring")
    await expect(menu).not.toHaveTextContent("Add link")
    await expect(menu).not.toHaveTextContent("Add sub-issue")
  },
})
