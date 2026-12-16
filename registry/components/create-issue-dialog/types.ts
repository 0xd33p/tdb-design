import type { ReactElement } from "react"

export type CreateIssueDialogOption = {
  value: string
  label: string
  group?: string
  color?: "accent" | "danger" | "muted"
}

export type CreateIssueDialogPerson = {
  id: string
  name: string
  avatarUrl?: string
  kind?: "person" | "bot"
}

export type IssueLink = {
  url: string
  title: string
}

export type SubIssueDraft = {
  id: number
  title: string
  description: string
  status: string
  priority: string
  assignee: string | null
  project: string
  labels: string[]
  dueDate: Date | null
  recurring: boolean
}

export type IssueDraft = {
  title: string
  description: string
  status: string
  priority: string | null
  assignee: string | null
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
  statuses?: CreateIssueDialogOption[]
  priorities?: CreateIssueDialogOption[]
  projects?: CreateIssueDialogOption[]
  labelOptions?: CreateIssueDialogOption[]
  people?: CreateIssueDialogPerson[]
  suggestions?: CreateIssueDialogPerson[]
  teamName?: string
  issueKey?: string
  defaultStatus?: string
  defaultPriority?: string
  defaultAssignee?: string | null
  defaultProject?: string
  defaultLabels?: string[]
  defaultCreateMore?: boolean
}
