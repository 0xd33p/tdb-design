import { useId, useState } from "react"
import { useDroppable } from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { ChevronRightIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { ProjectRow } from "./project-row"
import { statusDroppableId } from "./project-list-state"
import type { Project } from "./schema"

type ProjectStatusGroupProps = {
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

export function ProjectStatusGroup({
  status,
  projects,
  healthOptions,
  labelOptions,
  people,
  selectedIds,
  onSelectedChange,
  onProjectOpen,
  onAddProject,
}: ProjectStatusGroupProps) {
  const headingId = useId()
  const listId = useId()
  const [collapsed, setCollapsed] = useState(false)
  const { setNodeRef, isOver } = useDroppable({
    id: statusDroppableId(status.value),
  })

  return (
    <section
      ref={setNodeRef}
      aria-labelledby={headingId}
      data-slot="project-status-group"
      data-status={status.value}
      data-over={isOver}
      className="flex flex-col rounded-xl p-1 transition-colors data-[over=true]:bg-muted/40"
    >
      <header className="flex h-9 items-center gap-1 rounded-lg bg-muted/60 px-1.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-expanded={!collapsed}
          aria-controls={listId}
          aria-label={`${collapsed ? "Expand" : "Collapse"} ${status.label}`}
          className="size-5 shrink-0 text-muted-foreground"
          onClick={() => setCollapsed((current) => !current)}
        >
          <ChevronRightIcon
            className={
              collapsed
                ? "size-4"
                : "size-4 rotate-90 transition-transform"
            }
          />
        </Button>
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
      {!collapsed ? (
        <SortableContext
          id={status.value}
          items={projects.map((project) => project.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul id={listId} className="mt-1 flex flex-col">
            {projects.map((project) => (
              <ProjectRow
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
              <li className="flex h-9 items-center px-2 text-xs text-muted-foreground">
                No projects
              </li>
            ) : null}
          </ul>
        </SortableContext>
      ) : null}
    </section>
  )
}
