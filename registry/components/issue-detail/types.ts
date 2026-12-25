import type { ReactNode } from "react"

import type {
  IssueLabelCreator,
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { SubIssueListItem } from "@/registry/components/sub-issues-card/types"

export type IssueDetailAttachment = {
  id: string
  filename: string
  size?: number
  src?: string
  contentType?: string | null
}

export type IssueDetailActivityEvent =
  | {
      id: string
      type: "created"
      actor: string | null
      createdAt: string
    }
  | {
      id: string
      type: "priority"
      actor: string | null
      priority: string
      createdAt: string
    }
  | {
      id: string
      type: "status"
      actor: string | null
      from: string
      to: string
      createdAt: string
    }
  | {
      id: string
      type: "attachment"
      actor: string | null
      attachment: IssueDetailAttachment
      createdAt: string
    }

export type IssueDetailComment = {
  id: string
  author: string
  body: string
  createdAt: string
  attachments?: Array<string | IssueDetailAttachment>
}

export type IssueDetailProps = {
  title: string
  description?: string
  status: string
  priority?: string | null
  assignee?: string | null
  department?: string | null
  labels?: string[]
  project?: string | null
  milestone?: string | null
  dueDate?: Date | null
  attachments?: File[]
  subIssues?: SubIssueListItem[]
  events?: IssueDetailActivityEvent[]
  comments?: IssueDetailComment[]
  createdBy?: string | null
  createdAt?: string
  subscribed?: boolean
  currentUser?: IssuePerson
  activity?: ReactNode
  statuses: IssueOption[]
  priorities: IssueOption[]
  projects: IssueOption[]
  labelOptions: IssueOption[]
  milestones?: IssueOption[]
  departments?: IssueOption[]
  people: IssuePerson[]
  teamName: string
  onCreateLabel?: IssueLabelCreator
  onTitleChange?: (value: string) => void
  onDescriptionChange?: (value: string) => void
  onStatusChange?: (value: string) => void
  onPriorityChange?: (value: string) => void
  onAssigneeChange?: (value: string | null) => void
  onDepartmentChange?: (value: string | null) => void
  onLabelsChange?: (value: string[]) => void
  onProjectChange?: (value: string) => void
  onMilestoneChange?: (value: string | null) => void
  onDueDateChange?: (value: Date | null) => void
  onAttachmentsChange?: (value: File[]) => void
  onSubIssuesChange?: (value: SubIssueListItem[]) => void
  onCommentsChange?: (value: IssueDetailComment[]) => void
  onSubscribedChange?: (value: boolean) => void
  onOpenAttachment?: (id: string) => void
}
