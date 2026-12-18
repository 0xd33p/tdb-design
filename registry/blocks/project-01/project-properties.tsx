"use client"

import { useId } from "react"
import { ChevronDownIcon, PlayIcon } from "lucide-react"

import { LabelsPicker } from "@/registry/components/issue-metadata/menu/labels-picker"
import {
  PriorityPicker,
  StatusPicker,
} from "@/registry/components/issue-metadata/menu/status-priority-pickers"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { DependencyPicker } from "./project-dependency-picker"
import {
  HealthPicker,
  LeadPicker,
  MembersPicker,
  StartDatePicker,
  TargetDatePicker,
} from "./project-pickers"
import type { Project } from "./schema"

type ProjectPropertiesProps = {
  project: Project
  statuses: IssueOption[]
  priorities: IssueOption[]
  healthOptions: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  projects: Project[]
  teamName: string
  onChange: (patch: Partial<Project>) => void
}

export function ProjectProperties({
  project,
  statuses,
  priorities,
  healthOptions,
  labelOptions,
  people,
  projects,
  teamName,
  onChange,
}: ProjectPropertiesProps) {
  const propertiesId = useId()
  const dependencyProjects = projects
    .filter((candidate) => candidate.id !== project.id)
    .map((candidate) => ({ value: candidate.id, label: candidate.name }))

  return (
    <aside
      aria-label="Project properties"
      className="flex w-full flex-col gap-6 lg:w-48"
    >
      <div
        data-slot="project-detail-team"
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
            status={project.status}
            statuses={statuses}
            variant="row"
            onChange={(status) => onChange({ status })}
          />
          <PriorityPicker
            priority={project.priority ?? "none"}
            priorities={priorities}
            variant="row"
            onChange={(priority) =>
              onChange({ priority: priority === "none" ? null : priority })
            }
          />
          <HealthPicker
            health={project.health}
            healthOptions={healthOptions}
            variant="row"
            onChange={(health) => onChange({ health })}
          />
          <LeadPicker
            lead={project.lead ?? null}
            people={people}
            variant="row"
            onChange={(lead) => onChange({ lead })}
          />
          <MembersPicker
            members={project.members ?? []}
            people={people}
            variant="row"
            onChange={(members) => onChange({ members })}
          />
          <StartDatePicker
            startDate={project.startDate ?? null}
            variant="row"
            onChange={(startDate) => onChange({ startDate })}
          />
          <TargetDatePicker
            targetDate={project.targetDate ?? null}
            variant="row"
            onChange={(targetDate) => onChange({ targetDate })}
          />
          <LabelsPicker
            labels={project.labels ?? []}
            labelOptions={labelOptions}
            variant="property"
            onChange={(labels) => onChange({ labels })}
          />
          <DependencyPicker
            dependencies={project.dependencies ?? []}
            projects={dependencyProjects}
            variant="row"
            onChange={(dependencies) => onChange({ dependencies })}
          />
        </div>
      </section>
    </aside>
  )
}
