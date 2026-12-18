import { useState } from "react"

import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import type { CreateProjectDraft } from "./create-project-dialog"
import { nextProjectId } from "./project-utils"
import type { Project, Project01Data } from "./schema"

export type Project01View = "list" | "detail"

type UseProjectsStateOptions = {
  data: Project01Data
  defaultView?: Project01View
  defaultProjectId?: string
  onProjectsChange?: (projects: Project[]) => void
  onProjectOpen?: (project: Project) => void
}

export function useProjectsState({
  data,
  defaultView,
  defaultProjectId,
  onProjectsChange,
  onProjectOpen,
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
  const [createProjectOpen, setCreateProjectOpen] = useState(false)

  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) ?? null
  const showingDetail = view === "detail" && selectedProject !== null
  const visibleProjects =
    statusFilter === null
      ? projects
      : projects.filter((project) => project.status === statusFilter)
  const visibleStatuses =
    statusFilter === null
      ? projectList.projectStatuses
      : projectList.projectStatuses.filter(
          (status) => status.value === statusFilter,
        )

  function handleStatusFilterChange(value: string | null) {
    setStatusFilter(value)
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
      icon: "rocket",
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
    visibleProjects,
    visibleStatuses,
    createProjectOpen,
    setCreateProjectOpen,
    handleStatusFilterChange,
    openProject,
    updateProject,
    createProject,
  }
}
