export type SubIssueListItem = {
  id: number
  title: string
  description?: string
  status: string
  priority?: string
  assignee: string | null
  project?: string
  labels?: string[]
  dueDate?: Date | null
  attachments?: File[]
}
