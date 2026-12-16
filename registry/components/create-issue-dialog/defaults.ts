import type { CreateIssueDialogOption, CreateIssueDialogPerson } from "./types"

export const defaultStatuses: CreateIssueDialogOption[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
  { value: "canceled", label: "Canceled" },
]

export const defaultPriorities: CreateIssueDialogOption[] = [
  { value: "none", label: "No priority" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
]

export const defaultProjects: CreateIssueDialogOption[] = [
  { value: "first-project", label: "Dự án đầu tiên" },
]

export const defaultLabelOptions: CreateIssueDialogOption[] = [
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

export const defaultPeople: CreateIssueDialogPerson[] = [
  { id: "luyen-bui", name: "Luyen Bui" },
  { id: "linear", name: "Linear", kind: "bot" },
]

export const defaultTeamName = "Dinhhuyenbk93 team"
