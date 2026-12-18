import { useId } from "react"
import { useDroppable } from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { ProjectBoardCard } from "./project-board-card"
import { statusDroppableId } from "./project-list-state"
import type { Project } from "./schema"

type ProjectBoardColumnProps = {
  status: IssueOption
  projects: Project[]
  healthOptions: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  selectedIds: string[]
  onSelectedChange: (projectId: string, selected: boolean) => void
  onProjectOpen?: (project: Project) => void
  onAddProject?: (status: string) => void
}

export function ProjectBoardColumn({
  status,
  projects,
  healthOptions,
  labelOptions,
  people,
  selectedIds,
  onSelectedChange,
  onProjectOpen,
  onAddProject,
}: ProjectBoardColumnProps) {
  const headingId = useId()
  const listId = useId()
  const { setNodeRef, isOver } = useDroppable({
    id: statusDroppableId(status.value),
  })

  return (
    <section
      ref={setNodeRef}
      aria-labelledby={headingId}
      data-slot="project-board-column"
      data-status={status.value}
      data-over={isOver}
      className="flex w-72 max-w-[85vw] shrink-0 snap-start flex-col rounded-xl bg-muted/40 p-1.5 transition-colors data-[over=true]:bg-muted/70"
    >
      <header className="flex h-9 items-center gap-1.5 px-1">
        <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
          <StatusIcon value={status.value} />
        </span>
        <h2 id={headingId} className="text-[13px] font-semibold">
          {status.label}
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {projects.length}
        </span>
        {onAddProject ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Add project to ${status.label}`}
            className="ml-auto shrink-0 text-muted-foreground"
            onClick={() => onAddProject(status.value)}
          >
            <PlusIcon />
          </Button>
        ) : null}
      </header>
      <SortableContext
        id={status.value}
        items={projects.map((project) => project.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul id={listId} className="flex min-h-16 flex-col gap-1.5 px-0.5 pb-1">
          {projects.map((project) => (
            <ProjectBoardCard
              key={project.id}
              project={project}
              healthOptions={healthOptions}
              labelOptions={labelOptions}
              people={people}
              selected={selectedIds.includes(project.id)}
              onSelectedChange={onSelectedChange}
              onProjectOpen={onProjectOpen}
            />
          ))}
          {projects.length === 0 ? (
            <li className="flex h-20 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
              No projects
            </li>
          ) : null}
        </ul>
      </SortableContext>
    </section>
  )
}
