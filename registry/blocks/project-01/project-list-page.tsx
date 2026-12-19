"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DisplayOptionsMenu } from "@/registry/components/display-options-menu/display-options-menu"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { SearchInput } from "@/registry/components/search-input/search-input"
import { ProjectBoard } from "./project-board"
import { ProjectFilterMenu } from "./project-filter-menu"
import { ProjectList } from "./project-list"
import type { ProjectListLayout } from "./project-list-types"
import { ProjectTimeline } from "./timeline/timeline"
import type { Project } from "./schema"

type ProjectListPageProps = {
  projects: Project[]
  visibleProjects: Project[]
  projectStatuses: IssueOption[]
  visibleStatuses: IssueOption[]
  healthOptions: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  statusFilter: string | null
  leadFilter: string | null
  healthFilter: string | null
  searchQuery: string
  searchKey: number
  listLayout: ProjectListLayout
  onStatusFilterChange: (value: string | null) => void
  onLeadFilterChange: (value: string | null) => void
  onHealthFilterChange: (value: string | null) => void
  onSearchQueryChange: (value: string) => void
  onClearFilters: () => void
  onListLayoutChange: (value: ProjectListLayout) => void
  onProjectsChange: (projects: Project[]) => void
  onStatusChange?: (project: Project, status: string) => void
  onProjectOpen: (project: Project) => void
  onAddProject: (status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteProjects?: (projects: Project[]) => void
}

export function ProjectListPage({
  projects,
  visibleProjects,
  projectStatuses,
  visibleStatuses,
  healthOptions,
  labelOptions,
  people,
  statusFilter,
  leadFilter,
  healthFilter,
  searchQuery,
  searchKey,
  listLayout,
  onStatusFilterChange,
  onLeadFilterChange,
  onHealthFilterChange,
  onSearchQueryChange,
  onClearFilters,
  onListLayoutChange,
  onProjectsChange,
  onStatusChange,
  onProjectOpen,
  onAddProject,
  onSelectionChange,
  onDeleteProjects,
}: ProjectListPageProps) {
  const filterItems = [
    { value: "all", label: "All projects" },
    ...projectStatuses.map((status) => ({
      value: status.value,
      label: status.label,
    })),
  ]

  return (
    <div
      data-slot="project-list-page"
      className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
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
          <SearchInput
            key={searchKey}
            aria-label="Search projects"
            placeholder="Search projects..."
            variant="inline"
            className="h-7 w-40 sm:w-56"
            onValueChange={onSearchQueryChange}
          />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1">
            <ProjectFilterMenu
              statuses={projectStatuses}
              healthOptions={healthOptions}
              people={people}
              projects={projects}
              statusFilter={statusFilter}
              leadFilter={leadFilter}
              healthFilter={healthFilter}
              hasActiveFilters={
                statusFilter !== null ||
                leadFilter !== null ||
                healthFilter !== null ||
                searchQuery.trim() !== ""
              }
              onStatusFilterChange={onStatusFilterChange}
              onLeadFilterChange={onLeadFilterChange}
              onHealthFilterChange={onHealthFilterChange}
              onClearFilters={onClearFilters}
            />
            <DisplayOptionsMenu
              value={listLayout}
              onValueChange={onListLayoutChange}
              layouts={["list", "board", "timeline"]}
            />
          </div>
        </div>
      </div>
      {listLayout === "board" ? (
        <ProjectBoard
          key={`${statusFilter ?? "all"}:${leadFilter ?? "all"}:${healthFilter ?? "all"}:${searchQuery}`}
          projects={visibleProjects}
          statuses={visibleStatuses}
          healthOptions={healthOptions}
          labelOptions={labelOptions}
          people={people}
          onProjectsChange={onProjectsChange}
          onStatusChange={onStatusChange}
          onProjectOpen={onProjectOpen}
          onAddProject={onAddProject}
        />
      ) : listLayout === "timeline" ? (
        <ProjectTimeline
          projects={visibleProjects}
          statuses={projectStatuses}
          healthOptions={healthOptions}
          people={people}
          onProjectOpen={onProjectOpen}
        />
      ) : (
        <ProjectList
          key={`${statusFilter ?? "all"}:${leadFilter ?? "all"}:${healthFilter ?? "all"}:${searchQuery}`}
          projects={visibleProjects}
          statuses={visibleStatuses}
          healthOptions={healthOptions}
          labelOptions={labelOptions}
          people={people}
          onProjectsChange={onProjectsChange}
          onStatusChange={onStatusChange}
          onProjectOpen={onProjectOpen}
          onAddProject={onAddProject}
          onSelectionChange={onSelectionChange}
          onDeleteProjects={onDeleteProjects}
        />
      )}
    </div>
  )
}
