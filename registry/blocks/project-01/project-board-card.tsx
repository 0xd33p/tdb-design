import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { ProjectIcon } from "@/registry/components/issue-metadata/issue-icons"
import { labelDotClassName } from "@/registry/components/issue-metadata/label-colors"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { HealthIcon } from "./project-shared"
import { formatTargetDate, projectProgress } from "./project-utils"
import type { Project } from "./schema"

type ProjectBoardCardProps = {
  project: Project
  healthOptions: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  selected: boolean
  onSelectedChange: (projectId: string, selected: boolean) => void
  onProjectOpen?: (project: Project) => void
}

export function ProjectBoardCard({
  project,
  healthOptions,
  labelOptions,
  people,
  selected,
  onSelectedChange,
  onProjectOpen,
}: ProjectBoardCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: project.id })
  const lead = people.find((person) => person.id === project.lead)
  const { total, completed, percent } = projectProgress(project.issues)
  const targetDate = formatTargetDate(project.targetDate)
  const projectLabels = (project.labels ?? [])
    .map((value) => labelOptions.find((option) => option.value === value))
    .filter((option): option is IssueOption => option !== undefined)

  return (
    <li
      ref={setNodeRef}
      data-slot="project-board-card"
      data-dragging={isDragging}
      className="group/card relative z-0 list-none data-[dragging=true]:z-10 data-[dragging=true]:opacity-60"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <div
        {...listeners}
        {...attributes}
        role="group"
        aria-label={project.name}
        data-dragging={isDragging}
        data-selected={selected}
        className="flex cursor-grab flex-col gap-2 rounded-lg border border-border bg-card p-2.5 text-card-foreground shadow-xs outline-none transition-colors hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-ring/30 active:cursor-grabbing data-[dragging=true]:bg-muted data-[selected=true]:border-primary/50 data-[selected=true]:bg-muted/40"
      >
        <div className="flex items-center gap-1.5">
          <span className="flex size-4 shrink-0 items-center justify-center">
            <HealthIcon value={project.health} />
            <span className="sr-only">
              {optionLabel(healthOptions, project.health, project.health)}
            </span>
          </span>
          <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
            <ProjectIcon highlighted />
          </span>
          <span
            className="ml-auto flex size-5 shrink-0 items-center justify-center"
            onPointerDown={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
            onTouchStart={(event) => event.stopPropagation()}
          >
            <Checkbox
              checked={selected}
              aria-label={`Select ${project.name}`}
              onCheckedChange={(checked) =>
                onSelectedChange(project.id, checked === true)
              }
            />
          </span>
        </div>
        {onProjectOpen ? (
          <button
            type="button"
            className="min-w-0 rounded-sm text-left text-[13px] leading-snug font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/30"
            onClick={(event) => {
              event.stopPropagation()
              onProjectOpen(project)
            }}
          >
            {project.name}
          </button>
        ) : (
          <span className="min-w-0 text-[13px] leading-snug font-medium">
            {project.name}
          </span>
        )}
        {project.summary ? (
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        ) : null}
        {projectLabels.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {projectLabels.map((label) => (
              <span
                key={label.value}
                className="flex h-5 items-center gap-1.5 rounded-md border border-border bg-muted/40 px-1.5 text-xs text-muted-foreground"
              >
                <span
                  className={`size-2 shrink-0 rounded-full ${labelDotClassName(label.color)}`}
                  aria-hidden="true"
                />
                {label.label}
              </span>
            ))}
          </div>
        ) : null}
        <div className="flex items-center gap-2">
          <Progress
            value={percent}
            aria-label={`${project.name} progress`}
            className="flex-1"
          />
          <span className="shrink-0 text-[11px] font-medium text-muted-foreground tabular-nums">
            {percent}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
            {completed}/{total} issues
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            {lead ? (
              <PersonAvatar person={lead} className="size-5 shrink-0" />
            ) : null}
            {targetDate ? (
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {targetDate}
              </span>
            ) : null}
          </span>
        </div>
      </div>
    </li>
  )
}
