import type { ReactElement } from "react"

import type { IssueLink } from "@/registry/components/issue-form/types"
import type {
  IssueLabelCreator,
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { SubIssueDraft } from "@/registry/components/sub-issue-editor/types"

export type IssueDraft = {
  title: string
  description: string
  status: string
  priority: string | null
  assignee: string | null
  department: string | null
  project: string | null
  labels: string[]
  attachments: File[]
  dueDate: Date | null
  recurring: boolean
  links: IssueLink[]
  subIssues: SubIssueDraft[]
  createMore: boolean
}

export type CreateIssueDialogProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactElement
  onSubmit?: (issue: IssueDraft) => void
  statuses?: IssueOption[]
  priorities?: IssueOption[]
  projects?: IssueOption[]
  labelOptions?: IssueOption[]
  departments?: IssueOption[]
  people?: IssuePerson[]
  teamName?: string
  issueKey?: string
  onCreateLabel?: IssueLabelCreator
  defaultStatus?: string
  defaultPriority?: string
  defaultAssignee?: string | null
  defaultDepartment?: string | null
  defaultProject?: string
  defaultLabels?: string[]
  defaultCreateMore?: boolean
}
