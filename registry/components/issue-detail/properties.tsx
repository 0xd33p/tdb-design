"use client"

import { useId } from "react"
import { ChevronDownIcon, PlayIcon } from "lucide-react"

import { StatusPicker, PriorityPicker } from "@/registry/components/issue-metadata/menu/status-priority-pickers"
import {
  AssigneePicker,
  MilestonePicker,
  ProjectPicker,
} from "@/registry/components/issue-metadata/menu/assignee-project-pickers"
import { DepartmentPicker } from "@/registry/components/issue-metadata/menu/department-picker"
import { DueDatePicker } from "@/registry/components/issue-metadata/menu/due-date-picker"
import { LabelsPicker } from "@/registry/components/issue-metadata/menu/labels-picker"
import type {
  IssueLabelCreator,
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"

type IssueDetailPropertiesProps = {
  status: string
  priority: string
  assignee: string | null
  department: string | null
  labels: string[]
  project: string
  milestone: string | null
  dueDate: Date | null
  statuses: IssueOption[]
  priorities: IssueOption[]
  projects: IssueOption[]
  labelOptions: IssueOption[]
  milestones: IssueOption[]
  departments?: IssueOption[]
  people: IssuePerson[]
  teamName: string
  onCreateLabel?: IssueLabelCreator
  onStatusChange: (value: string) => void
  onPriorityChange: (value: string) => void
  onAssigneeChange: (value: string | null) => void
  onDepartmentChange?: (value: string | null) => void
  onLabelsChange: (value: string[]) => void
  onProjectChange: (value: string) => void
  onMilestoneChange: (value: string | null) => void
  onDueDateChange: (value: Date | null) => void
}

export function IssueDetailProperties({
  status,
  priority,
  assignee,
  department,
  labels,
  project,
  milestone,
  dueDate,
  statuses,
  priorities,
  projects,
  labelOptions,
  milestones,
  departments,
  people,
  teamName,
  onCreateLabel,
  onStatusChange,
  onPriorityChange,
  onAssigneeChange,
  onDepartmentChange,
  onLabelsChange,
  onProjectChange,
  onMilestoneChange,
  onDueDateChange,
}: IssueDetailPropertiesProps) {
  const propertiesId = useId()
  const labelsId = useId()
  const projectId = useId()

  return (
    <aside
      aria-label="Issue properties"
      className="flex w-full flex-col gap-6 lg:w-48"
    >
      <div
        data-slot="issue-detail-team"
        className="flex h-7 w-fit items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2 text-xs font-medium"
      >
        <PlayIcon className="size-3.5" />
        {teamName}
        <ChevronDownIcon className="size-3.5 text-muted-foreground" />
      </div>

      <section
        aria-labelledby={propertiesId}
        className="flex flex-col gap-1.5"
      >
        <h2
          id={propertiesId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Properties
        </h2>
        <div className="flex flex-col gap-0.5">
          <StatusPicker
            status={status}
            statuses={statuses}
            variant="row"
            onChange={onStatusChange}
          />
          <PriorityPicker
            priority={priority}
            priorities={priorities}
            variant="row"
            onChange={onPriorityChange}
          />
          <AssigneePicker
            assignee={assignee}
            people={people}
            variant="row"
            onChange={onAssigneeChange}
          />
          {departments && departments.length > 0 && onDepartmentChange ? (
            <DepartmentPicker
              department={department}
              departments={departments}
              variant="row"
              onChange={onDepartmentChange}
            />
          ) : null}
          <DueDatePicker dueDate={dueDate} onChange={onDueDateChange} />
        </div>
      </section>

      <section aria-labelledby={labelsId} className="flex flex-col gap-1.5">
        <h2
          id={labelsId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Labels
        </h2>
        <LabelsPicker
          labels={labels}
          labelOptions={labelOptions}
          variant="property"
          onCreateLabel={onCreateLabel}
          onChange={onLabelsChange}
        />
      </section>

      <section aria-labelledby={projectId} className="flex flex-col gap-1.5">
        <h2
          id={projectId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Project
        </h2>
        <div className="flex flex-col gap-0.5">
          <ProjectPicker
            teamName={teamName}
            project={project}
            projects={projects}
            variant="row"
            onChange={onProjectChange}
          />
          {milestone || milestones.length > 0 ? (
            <div className="relative ml-3 flex flex-col pl-3">
              <span
                aria-hidden="true"
                className="absolute top-0 -left-px h-3.5 w-2.5 rounded-bl-md border-b border-l border-border"
              />
              <MilestonePicker
                milestone={milestone}
                milestones={milestones}
                onChange={onMilestoneChange}
              />
            </div>
          ) : null}
        </div>
      </section>
    </aside>
  )
}
