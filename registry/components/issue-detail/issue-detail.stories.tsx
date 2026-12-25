import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { IssueDetail } from "./issue-detail"
import type { IssueDetailProps } from "./types"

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
  { value: "bug", label: "Bug", group: "Workspace labels", color: "danger" },
  {
    value: "improvement",
    label: "Improvement",
    group: "Workspace labels",
    color: "muted",
  },
]

const milestones: IssueOption[] = [{ value: "q1", label: "Q1" }]

const departments: IssueOption[] = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
]

const yesterday = new Date()
yesterday.setDate(yesterday.getDate() - 1)

const meta = preview.meta({
  title: "Component/Application/Issue Detail",
  component: IssueDetail,
  args: {
    title: "Issue 1",
    description: "",
    status: "in-progress",
    priority: "low",
    assignee: "luyen-bui",
    labels: ["feature"],
    project: "first-project",
    milestone: "q1",
    dueDate: yesterday,
    attachments: [],
    subIssues: [],
    comments: [],
    createdBy: "luyen-bui",
    createdAt: "2d ago",
    subscribed: true,
    currentUser: demoPeople[0],
    statuses,
    priorities,
    projects,
    labelOptions,
    milestones,
    people: demoPeople,
    teamName: "Build",
    onTitleChange: fn(),
    onDescriptionChange: fn(),
    onStatusChange: fn(),
    onPriorityChange: fn(),
    onAssigneeChange: fn(),
    onLabelsChange: fn(),
    onProjectChange: fn(),
    onMilestoneChange: fn(),
    onDueDateChange: fn(),
    onAttachmentsChange: fn(),
    onSubIssuesChange: fn(),
    onCommentsChange: fn(),
    onSubscribedChange: fn(),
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
    await userEvent.click(
      canvas.getByRole("button", { name: /Edit labels/ }),
    )
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Add labels" }),
      "Design",
    )
    await userEvent.click(
      await screen.findByRole("button", { name: 'Create "Design"' }),
    )
    await waitFor(() =>
      expect(args.onCreateLabel).toHaveBeenCalledWith("Design"),
    )
    await expect(args.onLabelsChange).toHaveBeenCalledWith([
      "feature",
      "design",
    ])
    await expect(
      await screen.findByRole("checkbox", { name: "Design" }),
    ).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("textbox", { name: "Add labels" })).toBeNull(),
    )
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Issue title" }),
    ).toHaveValue("Issue 1")
    await expect(canvas.getByText("Add description...")).toBeVisible()
    await expect(canvas.getByRole("heading", { name: "Activity" })).toBeVisible()
    await expect(
      canvas.getByRole("region", { name: "Activity" }),
    ).toHaveTextContent("Luyen Bui created · 2d ago")

    await userEvent.click(
      canvas.getByRole("button", { name: "Unsubscribe" }),
    )
    await expect(args.onSubscribedChange).toHaveBeenCalledWith(false)

    await userEvent.click(canvas.getByRole("button", { name: "Add reaction" }))
    await expect(
      canvas.getByRole("button", { name: "Remove reaction" }),
    ).toHaveTextContent("1")
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove reaction" }),
    )
    await expect(
      canvas.queryByRole("button", { name: "Remove reaction" }),
    ).toBeNull()

    await userEvent.click(
      canvas.getByRole("button", { name: "Add sub-issues" }),
    )
    await expect(canvas.getByText("Create sub-issue")).toBeVisible()
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Sub-issue title" }),
      "Write regression test",
    )
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Sub-issue description" }),
      "Cover drag edges",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Add sub-issue" }))
    await expect(args.onSubIssuesChange).toHaveBeenCalledWith([
      {
        id: 1,
        title: "Write regression test",
        description: "Cover drag edges",
        status: "backlog",
        priority: "none",
        assignee: "luyen-bui",
        project: "first-project",
        labels: [],
        dueDate: null,
        attachments: [],
      },
    ])

    await userEvent.click(canvas.getByRole("button", { name: "In Progress" }))
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Change status" }),
      "done",
    )
    await userEvent.click(await screen.findByRole("button", { name: "Done" }))
    await expect(args.onStatusChange).toHaveBeenCalledWith("done")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Change status" }),
      ).toBeNull(),
    )

    await userEvent.click(canvas.getByRole("button", { name: "Low" }))
    await userEvent.click(await screen.findByRole("button", { name: "High" }))
    await expect(args.onPriorityChange).toHaveBeenCalledWith("high")

    await userEvent.click(
      canvas.getByRole("button", { name: /Edit labels/ }),
    )
    await userEvent.click(await screen.findByRole("checkbox", { name: "Bug" }))
    await expect(args.onLabelsChange).toHaveBeenCalledWith(["feature", "bug"])
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByRole("checkbox", { name: "Bug" }),
      ).toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Due date Yesterday" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Clear due date" }),
    )
    await expect(args.onDueDateChange).toHaveBeenCalledWith(null)

    await userEvent.click(
      canvas.getByRole("button", { name: "First project" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "No project" }),
    )
    await expect(args.onProjectChange).toHaveBeenCalledWith("")

    await userEvent.click(canvas.getByRole("button", { name: "Q1" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "No milestone" }),
    )
    await expect(args.onMilestoneChange).toHaveBeenCalledWith(null)

    await userEvent.type(
      canvas.getByRole("textbox", { name: "Leave a comment" }),
      "Looks good",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Send comment" }))
    await expect(args.onCommentsChange).toHaveBeenCalledWith([
      expect.objectContaining({
        author: "luyen-bui",
        body: "Looks good",
        createdAt: "now",
      }),
    ])
  },
})

export const CreateSubIssue = meta.story({
  name: "Create sub-issue",
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add sub-issues" }),
    )
    await expect(canvas.getByText("Create sub-issue")).toBeVisible()
    await expect(
      canvas.getByRole("textbox", { name: "Sub-issue title" }),
    ).toBeVisible()
    await expect(
      canvas.getByRole("textbox", { name: "Sub-issue description" }),
    ).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Backlog" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Priority" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Labels" })).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "Sub-issue options" }),
    ).toBeVisible()
    await expect(
      canvas.getByRole("switch", { name: "Create more" }),
    ).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "Add sub-issue" }),
    ).toBeDisabled()
    const description = canvas.getByRole("textbox", {
      name: "Sub-issue description",
    })
    await userEvent.type(description, "No drag handle here")
    await expect(
      description
        .closest('[data-slot="markdown-editor"]')
        ?.querySelector(
          ".markdown-editor-drag-handle, .markdown-editor-row-drag-handle",
        ),
    ).toBeNull()
  },
})

export const MarkdownComment = meta.story({
  name: "Markdown comment",
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Leave a comment" })
    await userEvent.click(editor)
    await userEvent.type(editor, "Ready for review")
    await expect(
      editor
        .closest('[data-slot="markdown-editor"]')
        ?.querySelector(
          ".markdown-editor-drag-handle, .markdown-editor-row-drag-handle",
        ),
    ).toBeNull()
    await userEvent.keyboard("{Control>}a{/Control}")
    const toolbar = await screen.findByRole("toolbar", {
      name: "Text formatting",
    })
    await expect(toolbar).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Bold" }))
    await expect(
      screen.getByRole("button", { name: "Bold" }),
    ).toHaveAttribute("aria-pressed", "true")
    await expect(editor).not.toHaveTextContent("**")
    await userEvent.click(canvas.getByRole("button", { name: "Send comment" }))
    await expect(args.onCommentsChange).toHaveBeenCalledWith([
      expect.objectContaining({ body: "**Ready for review**" }),
    ])
  },
})

export const WithDescription = meta.story({
  args: {
    description:
      "# Release plan\n\nShip the **markdown** editor with:\n\n- tables\n- task lists\n- slash commands",
    priority: "high",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "Release plan" }),
    ).toBeVisible()
    await expect(canvas.getByText("markdown").tagName).toBe("STRONG")
    await expect(canvas.getByText("tables")).toBeVisible()
    await expect(canvas.queryByText("**markdown**")).toBeNull()
  },
})

export const WithActivity = meta.story({
  args: {
    events: [
      {
        id: "event-created",
        type: "created",
        actor: "luyen-bui",
        createdAt: "2d ago",
      },
      {
        id: "event-priority",
        type: "priority",
        actor: "luyen-bui",
        priority: "low",
        createdAt: "9min ago",
      },
      {
        id: "event-status",
        type: "status",
        actor: "luyen-bui",
        from: "todo",
        to: "in-progress",
        createdAt: "8min ago",
      },
    ],
    subIssues: [
      {
        id: 1,
        title: "Persist drag order",
        status: "in-progress",
        assignee: "luyen-bui",
      },
      {
        id: 2,
        title: "Add keyboard reorder",
        status: "backlog",
        assignee: "eddie-lake",
      },
    ],
    comments: [
      {
        id: "comment-1",
        author: "eddie-lake",
        body: "I checked the keyboard flow on mobile.",
        createdAt: "1d ago",
        attachments: ["review-notes.pdf"],
      },
      {
        id: "comment-2",
        author: "luyen-bui",
        body: "Verified on a phone layout.",
        createdAt: "30min ago",
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const activity = canvas.getByRole("region", { name: "Activity" })
    await expect(activity).toHaveTextContent("Luyen Bui created · 2d ago")
    await expect(activity).toHaveTextContent(
      "Luyen Bui set priority to Low · 9min ago",
    )
    await expect(activity).toHaveTextContent(
      "Luyen Bui moved from Todo to In Progress · 8min ago",
    )
    await expect(
      canvas.getByRole("button", { name: "Sub-issues 2" }),
    ).toBeVisible()
    await expect(
      canvas.getByText("I checked the keyboard flow on mobile."),
    ).toBeVisible()
    await expect(canvas.getByText("Verified on a phone layout.")).toBeVisible()
    await expect(canvas.getByText("review-notes.pdf")).toBeVisible()

    await userEvent.click(
      canvas.getByRole("button", { name: "More options for Persist drag order" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Remove sub-issue" }),
    )
    await expect(args.onSubIssuesChange).toHaveBeenCalledWith([
      expect.objectContaining({ id: 2, title: "Add keyboard reorder" }),
    ])
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  },
})

export const CustomActivity = meta.story({
  name: "Custom activity",
  args: {
    activity: <div data-testid="custom-activity">Custom activity</div>,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("custom-activity")).toBeVisible()
    expect(canvas.queryByRole("region", { name: "Activity" })).toBeNull()
  },
})

const attachmentEvents: IssueDetailProps["events"] = [
  {
    id: "event-created",
    type: "created",
    actor: "luyen-bui",
    createdAt: "2d ago",
  },
  {
    id: "event-attachment",
    type: "attachment",
    actor: "luyen-bui",
    attachment: {
      id: "attachment-1",
      filename: "evidence-1440.png",
      size: 184320,
      src: "/avatars/person-1.webp",
      contentType: "image/png",
    },
    createdAt: "5min ago",
  },
]

const attachmentComments: IssueDetailProps["comments"] = [
  {
    id: "comment-attachment",
    author: "eddie-lake",
    body: "Phone evidence is attached.",
    createdAt: "1d ago",
    attachments: [
      {
        id: "attachment-2",
        filename: "evidence-390.png",
        size: 128000,
        src: "/avatars/person-2.webp",
        contentType: "image/png",
      },
      {
        id: "attachment-3",
        filename: "report.pdf",
        size: 524288,
        contentType: "application/pdf",
      },
    ],
  },
]

export const AttachmentActivity = meta.story({
  name: "Attachment activity",
  args: {
    events: attachmentEvents,
    comments: attachmentComments,
    onOpenAttachment: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "evidence-1440.png" }),
    )
    await expect(args.onOpenAttachment).toHaveBeenCalledWith("attachment-1")
    await userEvent.click(
      canvas.getByRole("button", { name: "Open evidence-390.png" }),
    )
    await expect(args.onOpenAttachment).toHaveBeenCalledWith("attachment-2")
    await expect(canvas.getByText("report.pdf")).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "Open report.pdf" }),
    ).toBeNull()
  },
})

export const AttachmentActivityWithoutCallback = meta.story({
  name: "Attachment activity without callback",
  args: {
    events: attachmentEvents,
    comments: attachmentComments,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("evidence-1440.png")).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "evidence-1440.png" }),
    ).toBeNull()
    await expect(
      canvas.getByText("evidence-390.png, report.pdf"),
    ).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "Open evidence-390.png" }),
    ).toBeNull()
  },
})

export const Department = meta.story({
  args: {
    department: "design",
    departments,
    onDepartmentChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Design" }))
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
    await userEvent.click(canvas.getByRole("button", { name: "Design" }))
    const clearSearch = await screen.findByRole("textbox", {
      name: "Set department",
    })
    await waitFor(() => expect(clearSearch).toBeVisible())
    await userEvent.click(
      await screen.findByRole("button", { name: "No department" }),
    )
    await expect(args.onDepartmentChange).toHaveBeenCalledWith(null)
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
  },
})
