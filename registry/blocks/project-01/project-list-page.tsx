"use client"

import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type { IssueOption, IssuePerson } from "@/registry/components/issue-metadata/types"
import { ProjectRow } from "./project-row"
import type { Project } from "./schema"

type ProjectListPageProps = {
  projects: Project[]
  visibleProjects: Project[]
  projectStatuses: IssueOption[]
  visibleStatuses: IssueOption[]
  healthOptions: IssueOption[]
  people: IssuePerson[]
  statusFilter: string | null
  onStatusFilterChange: (value: string | null) => void
  onProjectOpen: (project: Project) => void
  onNewProject: () => void
}

export function ProjectListPage({
  projects,
  visibleProjects,
  projectStatuses,
  visibleStatuses,
  healthOptions,
  people,
  statusFilter,
  onStatusFilterChange,
  onProjectOpen,
  onNewProject,
}: ProjectListPageProps) {
  const filterItems = [
    { value: "all", label: "All projects" },
    ...projectStatuses.map((status) => ({
      value: status.value,
      label: status.label,
    })),
  ]
  const groups = visibleStatuses
    .map((status) => ({
      status,
      projects: visibleProjects.filter(
        (project) => project.status === status.value,
      ),
    }))
    .filter((group) => group.projects.length > 0)

  return (
    <div
      data-slot="project-list-page"
      className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Select
            value={statusFilter ?? "all"}
            onValueChange={(value) => {
              if (value !== null) {
                onStatusFilterChange(value === "all" ? null : value)
              }
            }}
            items={filterItems}
          >
            <SelectTrigger
              aria-label="Filter projects by status"
              className="min-w-32"
            >
              <SelectValue placeholder="All projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {filterItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <span className="hidden text-xs text-muted-foreground tabular-nums sm:inline">
            {projects.length} projects
          </span>
        </div>
        <Button type="button" size="sm" onClick={onNewProject}>
          <PlusIcon />
          New project
        </Button>
      </div>
      {groups.length > 0 ? (
        <div data-slot="project-list" className="flex flex-col gap-5">
          {groups.map((group) => (
            <section
              key={group.status.value}
              aria-label={group.status.label}
              className="flex flex-col gap-2"
            >
              <header className="flex items-center gap-1.5 px-1">
                <span className="flex size-4 items-center justify-center [&_svg]:size-3.5">
                  <StatusIcon value={group.status.value} />
                </span>
                <h2 className="text-xs font-medium text-muted-foreground">
                  {group.status.label}
                </h2>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {group.projects.length}
                </span>
              </header>
              <ul className="flex flex-col gap-2">
                {group.projects.map((project) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                    healthOptions={healthOptions}
                    people={people}
                    onOpen={onProjectOpen}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No projects in this view.
        </p>
      )}
    </div>
  )
}
