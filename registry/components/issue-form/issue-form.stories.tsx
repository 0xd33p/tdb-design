import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { IssueForm } from "./issue-form"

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
  title: "Component/Application/Issue Form",
  component: IssueForm,
  args: {
    title: "Fix login redirect",
    description: "Redirect back to the original page after sign in.",
    expanded: false,
    status: "backlog",
    priority: "none",
    assignee: "luyen-bui",
    project: "",
    labels: ["feature"],
    dueDate: null,
    recurring: false,
    statuses,
    priorities,
    projects,
    labelOptions,
    people: demoPeople,
    teamName: "Acme team",
    links: [{ url: "https://example.com/spec", title: "Spec" }],
    attachments: [],
    createMore: false,
    onTitleChange: fn(),
    onDescriptionChange: fn(),
    onToggleExpanded: fn(),
    onStatusChange: fn(),
    onPriorityChange: fn(),
    onAssigneeChange: fn(),
    onProjectChange: fn(),
    onLabelsChange: fn(),
    onDueDateChange: fn(),
    onRecurringChange: fn(),
    onAddLink: fn(),
    onAddSubIssue: fn(),
    onLinksChange: fn(),
    onFilesChange: fn(),
    onRemoveAttachment: fn(),
    onCreateMoreChange: fn(),
    onSubmit: fn(),
  },
})

export const Default = meta.story({
  args: {
    attachments: [
      new File(["log"], "trace.log", { type: "text/plain" }),
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Issue title" }),
    ).toHaveValue("Fix login redirect")
    await expect(canvas.getByText("Spec")).toBeVisible()
    await expect(canvas.getByText("trace.log")).toBeVisible()

    await userEvent.click(
      canvas.getByRole("button", { name: "Expand editor" }),
    )
    await expect(args.onToggleExpanded).toHaveBeenCalled()

    await userEvent.click(
      canvas.getByRole("switch", { name: "Create more" }),
    )
    await expect(args.onCreateMoreChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Remove trace.log" }),
    )
    await expect(args.onRemoveAttachment).toHaveBeenCalledWith(0)

    await userEvent.click(
      canvas.getByRole("button", { name: "Create Issue" }),
    )
    await expect(args.onSubmit).toHaveBeenCalled()
  },
})

export const WithDepartment = meta.story({
  name: "With department",
  args: {
    departments: [
      { value: "design", label: "Design" },
      { value: "engineering", label: "Engineering" },
    ],
    onDepartmentChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Department" }))
    const search = await screen.findByRole("textbox", {
      name: "Set department",
    })
    await waitFor(() => expect(search).toBeVisible())
    await userEvent.click(
      await screen.findByRole("button", { name: "Engineering" }),
    )
    await expect(args.onDepartmentChange).toHaveBeenCalledWith("engineering")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
  },
})

export const AddLink = meta.story({
  args: { links: [] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add link/ }),
    )
    await expect(args.onAddLink).toHaveBeenCalled()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).toBeNull(),
    )
  },
})

export const WithoutFooter = meta.story({
  args: {
    showFooter: false,
    children: <div>Sub-issue area</div>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Sub-issue area")).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "Create Issue" }),
    ).toBeNull()
    await expect(
      canvas.queryByRole("switch", { name: "Create more" }),
    ).toBeNull()
  },
})

export const Empty = meta.story({
  args: { title: "" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Create Issue" }),
    ).toBeDisabled()
  },
})
