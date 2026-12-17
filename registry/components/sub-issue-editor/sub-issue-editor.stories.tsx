import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { SubIssueEditor } from "./sub-issue-editor"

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
  title: "Component/Application/Sub-issue Editor",
  component: SubIssueEditor,
  args: {
    value: {
      id: 1,
      title: "",
      description: "",
      status: "backlog",
      priority: "none",
      assignee: "luyen-bui",
      project: "",
      labels: [],
      dueDate: null,
      attachments: [],
    },
    statuses,
    priorities,
    projects,
    labelOptions,
    people,
    teamName: "Acme team",
    createMore: false,
    onChange: fn(),
    onCancel: fn(),
    onAdd: fn(),
    onCreateMoreChange: fn(),
  },
})

export const Default = meta.story({
  args: {
    value: {
      id: 1,
      title: "Rotate the provider token",
      description: "",
      status: "backlog",
      priority: "none",
      assignee: "luyen-bui",
      project: "",
      labels: [],
      dueDate: null,
      attachments: [],
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "Sub-issue title" })
    const description = canvas.getByRole("textbox", {
      name: "Sub-issue description",
    })
    await userEvent.click(title)
    await userEvent.keyboard("{Enter}")
    await expect(description).toHaveFocus()
    await expect(args.onAdd).not.toHaveBeenCalled()

    await userEvent.keyboard("{Control>}{Enter}{/Control}")
    await expect(args.onAdd).toHaveBeenCalled()

    await userEvent.click(
      canvas.getByRole("switch", { name: "Create more" }),
    )
    await expect(args.onCreateMoreChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
  },
})

export const Empty = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: "Add sub-issue" }),
    ).toBeDisabled()
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }))
    await expect(args.onCancel).toHaveBeenCalled()
  },
})

export const WithAttachment = meta.story({
  args: {
    value: {
      id: 1,
      title: "Rotate the provider token",
      description: "",
      status: "backlog",
      priority: "none",
      assignee: "luyen-bui",
      project: "",
      labels: [],
      dueDate: null,
      attachments: [
        new File(["log"], "trace.log", { type: "text/plain" }),
      ],
    },
    createMore: true,
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText("trace.log")).toBeVisible()
    await expect(
      canvas.getByRole("switch", { name: "Create more" }),
    ).toBeChecked()
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove trace.log" }),
    )
    await expect(args.onChange).toHaveBeenCalledWith({
      ...args.value,
      attachments: [],
    })
    await userEvent.click(
      canvas.getByRole("button", { name: "Sub-issue options" }),
    )
    const menu = await screen.findByRole("menu")
    await expect(menu).toHaveTextContent("Set due date")
    await expect(menu).not.toHaveTextContent("Make recurring")
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitem", { name: /Make recurring/ }),
      ).toBeNull(),
    )
  },
})
