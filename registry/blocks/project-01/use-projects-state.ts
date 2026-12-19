import { useState } from "react"

import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import type { CreateProjectDraft } from "./create-project-dialog"
import { nextProjectId } from "./project-utils"
import type { Project, Project01Data } from "./schema"

import type { ProjectListLayout } from "./project-list-types"

export type Project01View = "list" | "detail"

type UseProjectsStateOptions = {
  data: Project01Data
  defaultView?: Project01View
  defaultProjectId?: string
  onProjectsChange?: (projects: Project[]) => void
  onProjectOpen?: (project: Project) => void
  onSelectionChange?: (selectedIds: string[]) => void
}

export function useProjectsState({
  data,
  defaultView,
  defaultProjectId,
  onProjectsChange,
  onProjectOpen,
  onSelectionChange,
}: UseProjectsStateOptions) {
  const { projectList } = data
  const currentUser: IssuePerson = projectList.people.find(
    (person) => person.name === data.user.name,
  ) ?? {
    id: "current-user",
    name: data.user.name,
    avatarUrl: data.user.avatar,
  }
  const [projects, setProjects] = useState<Project[]>(projectList.projects)
  const [view, setView] = useState<Project01View>(
    defaultView ?? (defaultProjectId ? "detail" : "list"),
  )
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    defaultProjectId ?? projectList.projects[0]?.id ?? null,
  )
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [leadFilter, setLeadFilter] = useState<string | null>(null)
  const [healthFilter, setHealthFilter] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchKey, setSearchKey] = useState(0)
  const [listLayout, setListLayout] = useState<ProjectListLayout>("list")
  const [createProjectOpen, setCreateProjectOpenState] = useState(false)
  const [createProjectStatus, setCreateProjectStatus] = useState<string | null>(
    null,
  )

  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) ?? null
  const showingDetail = view === "detail" && selectedProject !== null
  const normalizedSearch = searchQuery.trim().toLowerCase()
  const visibleProjects = projects.filter(
    (project) =>
      (statusFilter === null || project.status === statusFilter) &&
      (leadFilter === null || project.lead === leadFilter) &&
      (healthFilter === null || project.health === healthFilter) &&
      (normalizedSearch === "" ||
        project.name.toLowerCase().includes(normalizedSearch) ||
        project.summary.toLowerCase().includes(normalizedSearch)),
  )
  const visibleStatuses =
    statusFilter === null
      ? projectList.projectStatuses
      : projectList.projectStatuses.filter(
          (status) => status.value === statusFilter,
        )

  function handleStatusFilterChange(value: string | null) {
    setStatusFilter(value)
    onSelectionChange?.([])
  }

  function handleLeadFilterChange(value: string | null) {
    setLeadFilter(value)
    onSelectionChange?.([])
  }

  function handleHealthFilterChange(value: string | null) {
    setHealthFilter(value)
    onSelectionChange?.([])
  }

  function handleSearchQueryChange(value: string) {
    setSearchQuery(value)
    onSelectionChange?.([])
  }

  function handleClearFilters() {
    setStatusFilter(null)
    setLeadFilter(null)
    setHealthFilter(null)
    setSearchQuery("")
    setSearchKey((current) => current + 1)
    onSelectionChange?.([])
  }

  function handleListLayoutChange(value: ProjectListLayout) {
    setListLayout(value)
    onSelectionChange?.([])
  }

  function handleProjectsChange(nextVisibleProjects: Project[]) {
    const nextProjects =
      statusFilter === null &&
      leadFilter === null &&
      healthFilter === null &&
      normalizedSearch === ""
        ? nextVisibleProjects
        : (() => {
            const visibleIds = new Set(
              visibleProjects.map((project) => project.id),
            )
            const nextById = new Map(
              nextVisibleProjects.map((project) => [project.id, project]),
            )
            return projects
              .filter(
                (project) =>
                  !visibleIds.has(project.id) || nextById.has(project.id),
              )
              .map((project) => nextById.get(project.id) ?? project)
          })()
    setProjects(nextProjects)
    onProjectsChange?.(nextProjects)
  }

  function setCreateProjectOpen(nextOpen: boolean) {
    setCreateProjectOpenState(nextOpen)
    if (!nextOpen) {
      setCreateProjectStatus(null)
    }
  }

  function openCreateProject(status?: string) {
    setCreateProjectStatus(status ?? null)
    setCreateProjectOpenState(true)
  }

  function openProject(project: Project) {
    setSelectedProjectId(project.id)
    setView("detail")
    onProjectOpen?.(project)
  }

  function updateProject(projectId: string, patch: Partial<Project>) {
    const nextProjects = projects.map((project) =>
      project.id === projectId ? { ...project, ...patch } : project,
    )
    setProjects(nextProjects)
    onProjectsChange?.(nextProjects)
  }

  function createProject(draft: CreateProjectDraft) {
    const id = nextProjectId(draft.name, projects)
    const actor = draft.lead ?? currentUser.id
    const project: Project = {
      id,
      name: draft.name,
      summary: draft.summary,
      status: draft.status,
      priority: draft.priority,
      health: draft.health,
      lead: draft.lead,
      members: draft.members,
      startDate: draft.startDate,
      targetDate: draft.targetDate,
      labels: draft.labels,
      dependencies: draft.dependencies,
      description: draft.description,
      milestones: draft.milestones,
      issues: [],
      events: [
        {
          id: `event-${id}-created`,
          type: "created",
          actor,
          createdAt: "just now",
        },
      ],
      comments: [],
      subscribed: true,
      createdBy: actor,
      createdAt: "just now",
    }
    const nextProjects = [...projects, project]
    setProjects(nextProjects)
    onProjectsChange?.(nextProjects)
    setSelectedProjectId(project.id)
    setView("detail")
    setCreateProjectOpen(false)
    onProjectOpen?.(project)
  }

  return {
    currentUser,
    projects,
    view,
    setView,
    selectedProject,
    showingDetail,
    statusFilter,
    leadFilter,
    healthFilter,
    searchQuery,
    searchKey,
    listLayout,
    visibleProjects,
    visibleStatuses,
    createProjectOpen,
    createProjectStatus,
    setCreateProjectOpen,
    openCreateProject,
    handleStatusFilterChange,
    handleLeadFilterChange,
    handleHealthFilterChange,
    handleSearchQueryChange,
    handleClearFilters,
    handleListLayoutChange,
    handleProjectsChange,
    openProject,
    updateProject,
    createProject,
  }
}
