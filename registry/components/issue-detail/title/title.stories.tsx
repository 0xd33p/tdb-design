import { useState } from "react"
import { expect, fn } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { demoPeople } from "../../../../.storybook/demo-people"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { IssueDetail } from "../issue-detail"
import type { IssueDetailProps } from "../types"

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

function StatefulIssueDetail(args: IssueDetailProps) {
  const [title, setTitle] = useState(args.title)

  return (
    <IssueDetail
      {...args}
      title={title}
      onTitleChange={(value) => {
        args.onTitleChange?.(value)
        setTitle(value)
      }}
    />
  )
}

const longTitle =
  "Review editor spacing in this long issue title on a narrow screen"

export const LongTitle = meta.story({
  name: "Long title",
  args: {
    title: longTitle,
  },
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas }) => {
    const title = canvas.getByRole("textbox", { name: "Issue title" })
    const lineHeight = Number.parseFloat(getComputedStyle(title).lineHeight)
    expect(title).toHaveValue(longTitle)
    expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth)
    expect(title.scrollHeight).toBeLessThanOrEqual(title.clientHeight + 1)
    expect(title.getBoundingClientRect().height).toBeGreaterThan(
      lineHeight * 1.5,
    )
  },
})

export const TitleEditing = meta.story({
  name: "Single-line title editing",
  globals: {
    viewport: { value: "mobile" },
  },
  render: (args) => <StatefulIssueDetail {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "Issue title" })
    await userEvent.clear(title)
    await userEvent.type(title, "Short title")
    await expect(title).toHaveValue("Short title")
    const shortHeight = title.getBoundingClientRect().height

    await userEvent.clear(title)
    await userEvent.paste(longTitle)
    await expect(title).toHaveValue(longTitle)
    expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth)
    expect(title.scrollHeight).toBeLessThanOrEqual(title.clientHeight + 1)
    expect(title.getBoundingClientRect().height).toBeGreaterThan(shortHeight)

    await userEvent.clear(title)
    await userEvent.type(title, "One line")
    await userEvent.keyboard("{Enter}")
    await expect(title).toHaveValue("One line")
    await userEvent.type(title, " again")
    await expect(title).toHaveValue("One line again")

    await userEvent.clear(title)
    await userEvent.paste("First pasted line\nSecond pasted line")
    await expect(title).toHaveValue("First pasted line Second pasted line")
    await expect(args.onTitleChange).toHaveBeenLastCalledWith(
      "First pasted line Second pasted line",
    )
  },
})

export const ShortTitleDesktop = meta.story({
  name: "Short title desktop",
  globals: {
    viewport: { value: "desktop" },
  },
  play: async ({ canvas }) => {
    const title = canvas.getByRole("textbox", { name: "Issue title" })
    const style = getComputedStyle(title)
    expect(style.fontSize).toBe("24px")
    expect(style.lineHeight).toBe("32px")
    expect(style.fontWeight).toBe("600")
    expect(style.paddingTop).toBe("2px")
    expect(style.paddingBottom).toBe("2px")
    expect(style.paddingLeft).toBe("0px")
    expect(style.paddingRight).toBe("0px")
    expect(style.borderTopWidth).toBe("0px")
    expect(style.borderRightWidth).toBe("0px")
    expect(style.borderBottomWidth).toBe("0px")
    expect(style.borderLeftWidth).toBe("0px")
    expect(Math.round(title.getBoundingClientRect().height)).toBe(36)
  },
})
