import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"

export const defaultStatuses: IssueOption[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
  { value: "canceled", label: "Canceled" },
]

export const defaultPriorities: IssueOption[] = [
  { value: "none", label: "No priority" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
]

export const defaultProjects: IssueOption[] = [
  { value: "first-project", label: "First project" },
]

export const defaultLabelOptions: IssueOption[] = [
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

export const defaultPeople: IssuePerson[] = [
  { id: "luyen-bui", name: "Luyen Bui" },
  { id: "linear", name: "Linear", kind: "bot" },
]

export const defaultTeamName = "Dinhhuyenbk93 team"
