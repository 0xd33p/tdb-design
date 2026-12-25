import type { IssueDraft } from "@/registry/blocks/create-issue-dialog/types"
import { formatDueDate } from "@/registry/components/issue-metadata/dates"
import type { IssueListItem } from "@/registry/components/issue-list/types"

function issueKeyPrefix(issues: IssueListItem[]) {
  const prefix = issues[0]?.key.split("-")[0]
  return prefix || "DIN"
}

function issueKeyNumber(key: string) {
  const match = /-(\d+)$/.exec(key)
  return match ? Number(match[1]) : 0
}

export function nextIssueKey(issues: IssueListItem[]) {
  const prefix = issueKeyPrefix(issues)
  const highest = issues.reduce(
    (current, issue) => Math.max(current, issueKeyNumber(issue.key)),
    0,
  )
  return `${prefix}-${String(highest + 1).padStart(3, "0")}`
}

export function issueDraftToListItem(
  issues: IssueListItem[],
  draft: IssueDraft,
): IssueListItem {
  const key = nextIssueKey(issues)
  return {
    id: key,
    key,
    title: draft.title,
    status: draft.status,
    priority: draft.priority,
    assignee: draft.assignee,
    department: draft.department,
    labels: draft.labels,
    dueDate: draft.dueDate ? formatDueDate(draft.dueDate) : null,
  }
}
