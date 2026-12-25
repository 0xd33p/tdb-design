import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { SelectionBarLabels } from "@/registry/components/selection-bar/selection-bar"

export type IssueListLayout = "list" | "board"

export type IssueListItem = {
  id: string
  key: string
  title: string
  status: string
  priority?: string | null
  assignee?: string | null
  department?: string | null
  labels?: string[]
  dueDate?: string | null
}

export type IssueListProps = {
  issues: IssueListItem[]
  statuses: IssueOption[]
  defaultCollapsedStatuses?: string[]
  priorities?: IssueOption[]
  labelOptions?: IssueOption[]
  people?: IssuePerson[]
  onIssuesChange?: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onIssueOpen?: (issue: IssueListItem) => void
  onAddIssue?: (status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteIssues?: (issues: IssueListItem[]) => void
  selectionLabels?: Partial<SelectionBarLabels>
}
