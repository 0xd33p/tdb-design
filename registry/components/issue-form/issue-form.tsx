"use client"

import { useId, type FormEvent, type ReactNode } from "react"

import { IssueMetadata } from "@/registry/components/issue-metadata/issue-metadata"
import type {
  IssueLabelCreator,
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { IssueAttachments } from "./issue-attachments"
import { IssueDraftFields } from "./issue-draft-fields"
import { IssueLinks } from "./issue-links"
import type { IssueLink } from "./types"

export type IssueFormProps = {
  title: string
  description: string
  expanded: boolean
  status: string
  priority: string
  assignee: string | null
  department?: string | null
  project: string
  labels: string[]
  dueDate: Date | null
  recurring: boolean
  statuses: IssueOption[]
  priorities: IssueOption[]
  projects: IssueOption[]
  labelOptions: IssueOption[]
  departments?: IssueOption[]
  people: IssuePerson[]
  teamName: string
  onCreateLabel?: IssueLabelCreator
  links: IssueLink[]
  attachments: File[]
  createMore: boolean
  showFooter?: boolean
  onClose?: () => void
  onTitleChange: (value: string) => void
  onDescriptionChange: (value: string) => void
  onToggleExpanded: () => void
  onStatusChange: (value: string) => void
  onPriorityChange: (value: string) => void
  onAssigneeChange: (value: string | null) => void
  onDepartmentChange?: (value: string | null) => void
  onProjectChange: (value: string) => void
  onLabelsChange: (value: string[]) => void
  onDueDateChange: (value: Date | null) => void
  onRecurringChange?: (value: boolean) => void
  onAddLink: () => void
  onAddSubIssue?: () => void
  onLinksChange: (links: IssueLink[]) => void
  onFilesChange: (files: File[]) => void
  onRemoveAttachment: (index: number) => void
  onCreateMoreChange: (value: boolean) => void
  onSubmit: () => void
  children?: ReactNode
}

export function IssueForm({
  title,
  description,
  expanded,
  status,
  priority,
  assignee,
  department = null,
  project,
  labels,
  dueDate,
  recurring,
  statuses,
  priorities,
  projects,
  labelOptions,
  departments,
  people,
  teamName,
  onCreateLabel,
  links,
  attachments,
  createMore,
  showFooter = true,
  onClose,
  onTitleChange,
  onDescriptionChange,
  onToggleExpanded,
  onStatusChange,
  onPriorityChange,
  onAssigneeChange,
  onDepartmentChange,
  onProjectChange,
  onLabelsChange,
  onDueDateChange,
  onRecurringChange,
  onAddLink,
  onAddSubIssue,
  onLinksChange,
  onFilesChange,
  onRemoveAttachment,
  onCreateMoreChange,
  onSubmit,
  children,
}: IssueFormProps) {
  const createMoreId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <IssueDraftFields
        title={title}
        description={description}
        expanded={expanded}
        onTitleChange={onTitleChange}
        onDescriptionChange={onDescriptionChange}
        onToggleExpanded={onToggleExpanded}
        onFilesChange={onFilesChange}
        onClose={onClose}
      />

      <div className="px-5 pb-4">
        <IssueMetadata
          status={status}
          priority={priority}
          assignee={assignee}
          department={department}
          project={project}
          labels={labels}
          dueDate={dueDate}
          recurring={recurring}
          statuses={statuses}
          priorities={priorities}
          projects={projects}
          labelOptions={labelOptions}
          departments={departments}
          people={people}
          teamName={teamName}
          onCreateLabel={onCreateLabel}
          onStatusChange={onStatusChange}
          onPriorityChange={onPriorityChange}
          onAssigneeChange={onAssigneeChange}
          onDepartmentChange={onDepartmentChange}
          onProjectChange={onProjectChange}
          onLabelsChange={onLabelsChange}
          onDueDateChange={onDueDateChange}
          onRecurringChange={onRecurringChange}
          onAddSubIssue={onAddSubIssue}
          onAddLink={onAddLink}
        />
      </div>

      <IssueLinks
        links={links}
        onRemove={(index) =>
          onLinksChange(links.filter((_, itemIndex) => itemIndex !== index))
        }
      />

      {children}

      {showFooter ? (
        <IssueAttachments
          attachments={attachments}
          createMore={createMore}
          createMoreId={createMoreId}
          submitDisabled={title.trim().length === 0}
          onFilesChange={onFilesChange}
          onRemoveAttachment={onRemoveAttachment}
          onCreateMoreChange={onCreateMoreChange}
        />
      ) : null}
    </form>
  )
}
