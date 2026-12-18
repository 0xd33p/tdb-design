import { CalendarIcon, FolderIcon } from "lucide-react"

import { Progress } from "@/components/ui/progress"
import type { IssueOption, IssuePerson } from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { resolveIcon } from "./icons"
import { HealthBadge } from "./project-shared"
import { formatTargetDate, projectProgress } from "./project-utils"
import type { Project } from "./schema"

type ProjectRowProps = {
  project: Project
  healthOptions: IssueOption[]
  people: IssuePerson[]
  onOpen: (project: Project) => void
}

export function ProjectRow({
  project,
  healthOptions,
  people,
  onOpen,
}: ProjectRowProps) {
  const lead = people.find((person) => person.id === project.lead)
  const { total, completed, percent } = projectProgress(project.issues)
  const targetDate = formatTargetDate(project.targetDate)

  return (
    <li data-slot="project-row">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group flex w-full flex-col gap-3 rounded-xl border border-border bg-card p-3 text-left transition-colors outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring/30 md:flex-row md:items-center md:justify-between"
      >
        <span className="flex min-w-0 items-start gap-2.5">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted [&_svg]:size-4">
            {resolveIcon(project.icon, "size-4") ?? (
              <FolderIcon className="size-4" />
            )}
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="truncate text-sm font-medium">
                {project.name}
              </span>
              <HealthBadge
                health={project.health}
                healthOptions={healthOptions}
              />
            </span>
            <span className="line-clamp-2 text-xs text-muted-foreground md:line-clamp-1">
              {project.summary}
            </span>
          </span>
        </span>
        <span className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 pl-10 md:justify-end md:pl-0">
          <span className="flex items-center gap-2">
            <Progress
              value={percent}
              aria-label={`${project.name} progress: ${completed} of ${total} issues`}
              className="w-20"
            />
            <span className="w-8 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
              {percent}%
            </span>
          </span>
          {lead ? (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <PersonAvatar person={lead} className="size-5 shrink-0" />
              <span className="max-w-24 truncate">{lead.name}</span>
            </span>
          ) : null}
          {targetDate ? (
            <span className="flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
              <CalendarIcon className="size-3.5" />
              {targetDate}
            </span>
          ) : null}
        </span>
      </button>
    </li>
  )
}
