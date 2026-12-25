import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import { IssueMetadata } from "./issue-metadata"
import type { IssueOption } from "./types"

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
    people: demoPeople,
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

export const CreateLabel = meta.story({
  args: {
    onCreateLabel: fn(async (name: string) => ({
      value: "design",
      label: name,
      group: "Workspace labels",
      color: "muted" as const,
    })),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Labels" }))
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Add labels" }),
      "Design",
    )
    await expect(screen.queryByText("No labels found.")).toBeNull()
    await userEvent.click(
      await screen.findByRole("button", { name: 'Create "Design"' }),
    )
    await waitFor(() =>
      expect(args.onCreateLabel).toHaveBeenCalledWith("Design"),
    )
    await expect(args.onLabelsChange).toHaveBeenCalledWith(["design"])
    await expect(
      await screen.findByRole("checkbox", { name: "Design" }),
    ).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("textbox", { name: "Add labels" })).toBeNull(),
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

export const WithDepartment = meta.story({
  name: "With department",
  args: {
    departments: [
      { value: "design", label: "Design" },
      { value: "engineering", label: "Engineering" },
      { value: "nhan-su", label: "Phòng Nhân sự" },
    ],
    department: "design",
    onDepartmentChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Design" }))
    const search = await screen.findByRole("textbox", {
      name: "Set department",
    })
    await waitFor(() => expect(search).toBeVisible())
    await userEvent.type(search, "nhan")
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /Phòng Nhân sự/ }),
      ).toBeVisible(),
    )
    expect(screen.queryByRole("button", { name: "Engineering" })).toBeNull()
    await userEvent.clear(search)
    await userEvent.type(search, "khong-co")
    await waitFor(() =>
      expect(screen.getByText("No departments found.")).toBeVisible(),
    )
    await userEvent.clear(search)
    await userEvent.type(search, "nhan")
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
    await userEvent.click(canvas.getByRole("button", { name: "Design" }))
    const reopened = await screen.findByRole("textbox", {
      name: "Set department",
    })
    await expect(reopened).toHaveValue("")
    await userEvent.type(reopened, "nhan")
    await userEvent.click(
      await screen.findByRole("button", { name: /Phòng Nhân sự/ }),
    )
    await expect(args.onDepartmentChange).toHaveBeenCalledWith("nhan-su")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
  },
})
