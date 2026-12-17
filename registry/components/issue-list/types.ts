import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"

export type IssueListItem = {
  id: string
  key: string
  title: string
  status: string
  priority?: string | null
  assignee?: string | null
  labels?: string[]
  dueDate?: string | null
}

export type IssueListProps = {
  issues: IssueListItem[]
  statuses: IssueOption[]
  priorities?: IssueOption[]
  labelOptions?: IssueOption[]
  people?: IssuePerson[]
  onIssuesChange?: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onAddIssue?: (status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
}
