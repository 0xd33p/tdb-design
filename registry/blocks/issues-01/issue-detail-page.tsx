import type { ReactNode } from "react"

import type { IssueListItem } from "@/registry/components/issue-list/issue-list"
import { formatDueDate } from "@/registry/components/issue-metadata/dates"
import type {
  IssueLabelCreator,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { IssueDetail } from "@/registry/components/issue-detail/issue-detail"
import type { Issues01Data } from "./schema"
import type { IssueDetailState } from "./detail-state"

type IssueDetailPageProps = {
  issue: IssueListItem
  detail: IssueDetailState
  issueList: Issues01Data["issueList"]
  currentUser: IssuePerson
  teamName: string
  renderActivity?: (issue: IssueListItem) => ReactNode
  onCreateLabel?: IssueLabelCreator
  onIssueChange: (patch: Partial<IssueListItem>) => void
  onDetailChange: (patch: Partial<IssueDetailState>) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onOpenAttachment?: (id: string) => void
}

export function IssueDetailPage({
  issue,
  detail,
  issueList,
  currentUser,
  teamName,
  renderActivity,
  onCreateLabel,
  onIssueChange,
  onDetailChange,
  onStatusChange,
  onOpenAttachment,
}: IssueDetailPageProps) {
  return (
    <IssueDetail
      key={issue.id}
      title={issue.title}
      description={detail.description}
      status={issue.status}
      priority={issue.priority ?? "none"}
      assignee={issue.assignee ?? null}
      department={issue.department ?? null}
      labels={issue.labels ?? []}
      project={detail.project}
      milestone={detail.milestone}
      dueDate={detail.dueDate}
      attachments={detail.attachments}
      subIssues={detail.subIssues}
      events={detail.events}
      comments={detail.comments}
      createdBy={detail.createdBy}
      createdAt={detail.createdAt}
      subscribed={detail.subscribed}
      currentUser={currentUser}
      activity={renderActivity?.(issue)}
      statuses={issueList.statuses}
      priorities={issueList.priorities}
      projects={issueList.projects}
      labelOptions={issueList.labelOptions}
      milestones={issueList.milestones}
      departments={issueList.departments}
      people={issueList.people}
      teamName={teamName}
      onCreateLabel={onCreateLabel}
      onTitleChange={(title) => onIssueChange({ title })}
      onDescriptionChange={(description) => onDetailChange({ description })}
      onStatusChange={(status) => {
        onIssueChange({ status })
        onStatusChange?.({ ...issue, status }, status)
      }}
      onPriorityChange={(priority) =>
        onIssueChange({
          priority: priority === "none" ? null : priority,
        })
      }
      onAssigneeChange={(assignee) => onIssueChange({ assignee })}
      onDepartmentChange={(department) => onIssueChange({ department })}
      onLabelsChange={(labels) => onIssueChange({ labels })}
      onProjectChange={(project) => onDetailChange({ project })}
      onMilestoneChange={(milestone) => onDetailChange({ milestone })}
      onDueDateChange={(dueDate) => {
        onDetailChange({ dueDate })
        onIssueChange({ dueDate: dueDate ? formatDueDate(dueDate) : null })
      }}
      onAttachmentsChange={(attachments) => onDetailChange({ attachments })}
      onSubIssuesChange={(subIssues) => onDetailChange({ subIssues })}
      onCommentsChange={(comments) => onDetailChange({ comments })}
      onSubscribedChange={(subscribed) => onDetailChange({ subscribed })}
      onOpenAttachment={onOpenAttachment}
    />
  )
}
