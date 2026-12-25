"use client"

import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { formatDueDate } from "./dates"
import { IssueMoreMenu } from "./menu/issue-more-menu"
import { LabelsPicker } from "./menu/labels-picker"
import { AssigneePicker, ProjectPicker } from "./menu/assignee-project-pickers"
import { DepartmentPicker } from "./menu/department-picker"
import { PriorityPicker, StatusPicker } from "./menu/status-priority-pickers"
import type {
  IssueLabelCreator,
  IssueOption,
  IssuePerson,
} from "./types"

type IssueMetadataProps = {
  status: string
  priority: string
  assignee: string | null
  department?: string | null
  project: string
  labels: string[]
  dueDate: Date | null
  recurring?: boolean
  moreOptionsLabel?: string
  statuses: IssueOption[]
  priorities: IssueOption[]
  projects: IssueOption[]
  labelOptions: IssueOption[]
  departments?: IssueOption[]
  people: IssuePerson[]
  teamName: string
  onCreateLabel?: IssueLabelCreator
  onStatusChange: (value: string) => void
  onPriorityChange: (value: string) => void
  onAssigneeChange: (value: string | null) => void
  onDepartmentChange?: (value: string | null) => void
  onProjectChange: (value: string) => void
  onLabelsChange: (value: string[]) => void
  onDueDateChange: (value: Date | null) => void
  onRecurringChange?: (value: boolean) => void
  onAddSubIssue?: () => void
  onAddLink?: () => void
}

export function IssueMetadata({
  status,
  priority,
  assignee,
  department = null,
  project,
  labels,
  dueDate,
  recurring,
  moreOptionsLabel,
  statuses,
  priorities,
  projects,
  labelOptions,
  departments,
  people,
  teamName,
  onCreateLabel,
  onStatusChange,
  onPriorityChange,
  onAssigneeChange,
  onDepartmentChange,
  onProjectChange,
  onLabelsChange,
  onDueDateChange,
  onRecurringChange,
  onAddSubIssue,
  onAddLink,
}: IssueMetadataProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <StatusPicker
        status={status}
        statuses={statuses}
        onChange={onStatusChange}
      />
      <PriorityPicker
        priority={priority}
        priorities={priorities}
        onChange={onPriorityChange}
      />
      <AssigneePicker
        assignee={assignee}
        people={people}
        onChange={onAssigneeChange}
      />
      {departments && departments.length > 0 && onDepartmentChange ? (
        <DepartmentPicker
          department={department}
          departments={departments}
          onChange={onDepartmentChange}
        />
      ) : null}
      <ProjectPicker
        teamName={teamName}
        project={project}
        projects={projects}
        onChange={onProjectChange}
      />
      <LabelsPicker
        labels={labels}
        labelOptions={labelOptions}
        onCreateLabel={onCreateLabel}
        onChange={onLabelsChange}
      />
      {dueDate ? (
        <Button
          type="button"
          variant="outline"
          aria-label={`Clear due date ${formatDueDate(dueDate)}`}
          onClick={() => onDueDateChange(null)}
        >
          <CalendarIcon />
          {formatDueDate(dueDate)}
        </Button>
      ) : null}
      <IssueMoreMenu
        dueDate={dueDate}
        recurring={recurring}
        triggerLabel={moreOptionsLabel}
        onDueDateChange={onDueDateChange}
        onRecurringChange={onRecurringChange}
        onAddSubIssue={onAddSubIssue}
        onAddLink={onAddLink}
      />
    </div>
  )
}
