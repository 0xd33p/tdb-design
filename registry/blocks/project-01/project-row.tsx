import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { FolderIcon } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { labelDotClassName } from "@/registry/components/issue-metadata/label-colors"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { resolveIcon } from "./icons"
import { HealthIcon } from "./project-shared"
import { formatTargetDate, projectProgress } from "./project-utils"
import type { Project } from "./schema"

type ProjectRowProps = {
  project: Project
  healthOptions: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  selected: boolean
  onSelectedChange: (projectId: string, selected: boolean) => void
  onProjectOpen?: (project: Project) => void
}

export function ProjectRow({
  project,
  healthOptions,
  labelOptions,
  people,
  selected,
  onSelectedChange,
  onProjectOpen,
}: ProjectRowProps) {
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
      data-slot="project-row"
      data-dragging={isDragging}
      className="group/row relative z-0 list-none data-[dragging=true]:z-10 data-[dragging=true]:opacity-60"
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
        className="flex h-9 cursor-grab items-center gap-1.5 rounded-md pr-2 outline-none transition-colors hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring/30 active:cursor-grabbing data-[dragging=true]:bg-muted data-[selected=true]:bg-muted/20"
      >
        <span
          className="ml-2 flex size-4 shrink-0 items-center justify-center"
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
        <span className="flex size-4 shrink-0 items-center justify-center">
          <HealthIcon value={project.health} />
          <span className="sr-only">
            {optionLabel(healthOptions, project.health, project.health)}
          </span>
        </span>
        <span className="flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3.5">
          {resolveIcon(project.icon, "size-3.5") ?? (
            <FolderIcon className="size-3.5" />
          )}
        </span>
        {onProjectOpen ? (
          <button
            type="button"
            className="min-w-0 flex-1 truncate rounded-sm text-left text-[13px] font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/30"
            onClick={(event) => {
              event.stopPropagation()
              onProjectOpen(project)
            }}
          >
            {project.name}
          </button>
        ) : (
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium">
            {project.name}
          </span>
        )}
        {projectLabels.length > 0 ? (
          <span className="hidden shrink-0 items-center gap-1.5 md:flex">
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
          </span>
        ) : null}
        <span
          className="hidden shrink-0 text-xs text-muted-foreground tabular-nums sm:inline"
          aria-label={`${project.name} progress: ${completed} of ${total} issues`}
        >
          {percent}%
        </span>
        {lead ? (
          <PersonAvatar person={lead} className="size-5 shrink-0" />
        ) : (
          <span className="size-5 shrink-0" aria-hidden="true" />
        )}
        {targetDate ? (
          <span className="hidden shrink-0 text-xs text-muted-foreground tabular-nums lg:inline">
            {targetDate}
          </span>
        ) : null}
      </div>
    </li>
  )
}
