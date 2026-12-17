import type { IssueDraft } from "@/registry/blocks/create-issue-dialog/types"
import type {
  IssueDetailActivityEvent,
  IssueDetailComment,
} from "@/registry/components/issue-detail/types"
import type { SubIssueListItem } from "@/registry/components/sub-issues-card/types"
import type { Issues01Data } from "./schema"

export type IssueDetailState = {
  description: string
  project: string
  milestone: string | null
  dueDate: Date | null
  attachments: File[]
  subIssues: SubIssueListItem[]
  events: IssueDetailActivityEvent[]
  comments: IssueDetailComment[]
  createdBy: string | null
  createdAt: string
  subscribed: boolean
}

function parseDetailDate(value: string | null | undefined) {
  if (!value) {
    return null
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export function createEmptyIssueDetail(createdBy: string | null): IssueDetailState {
  return {
    description: "",
    project: "",
    milestone: null,
    dueDate: null,
    attachments: [],
    subIssues: [],
    events: [],
    comments: [],
    createdBy,
    createdAt: "just now",
    subscribed: true,
  }
}

export function initialIssueDetails(
  data: Issues01Data,
  currentUserId: string | null,
) {
  return Object.fromEntries(
    data.issueList.issues.map((issue) => {
      const detail = issue.detail
      return [
        issue.id,
        {
          description: detail?.description ?? "",
          project: detail?.project ?? "",
          milestone: detail?.milestone ?? null,
          dueDate: parseDetailDate(detail?.dueDate),
          attachments: [],
          subIssues: detail?.subIssues ?? [],
          events: detail?.events ?? [],
          comments: detail?.comments ?? [],
          createdBy: detail?.createdBy ?? currentUserId,
          createdAt: detail?.createdAt ?? "just now",
          subscribed: true,
        } satisfies IssueDetailState,
      ]
    }),
  )
}

export function createIssueDetailFromDraft(
  draft: IssueDraft,
  createdBy: string | null,
): IssueDetailState {
  return {
    description: draft.description,
    project: draft.project ?? "",
    milestone: null,
    dueDate: draft.dueDate,
    attachments: draft.attachments,
    subIssues: draft.subIssues.map((subIssue) => ({
      ...subIssue,
      title: subIssue.title.trim(),
      description: subIssue.description.trim(),
    })),
    events: [],
    comments: [],
    createdBy,
    createdAt: "just now",
    subscribed: true,
  }
}
