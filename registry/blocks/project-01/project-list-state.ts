import {
  closestCorners,
  pointerWithin,
  type CollisionDetection,
} from "@dnd-kit/core"

import type { IssueOption } from "@/registry/components/issue-metadata/types"
import type { Project } from "./schema"

export type ProjectStatusGroup = {
  status: IssueOption
  projects: Project[]
}

const statusDroppablePrefix = "status:"

export function statusDroppableId(status: string) {
  return `${statusDroppablePrefix}${status}`
}

export function statusFromDroppableId(id: string) {
  if (!id.startsWith(statusDroppablePrefix)) {
    return null
  }
  return id.slice(statusDroppablePrefix.length)
}

export const statusCollisionDetection: CollisionDetection = (args) => {
  const pointerCollisions = pointerWithin(args)
  if (pointerCollisions.length === 0) {
    return closestCorners(args)
  }
  return [...pointerCollisions].sort((a, b) => {
    const aIsGroup = statusFromDroppableId(String(a.id)) === null ? 0 : 1
    const bIsGroup = statusFromDroppableId(String(b.id)) === null ? 0 : 1
    return aIsGroup - bIsGroup
  })
}

export function groupProjects(
  projects: Project[],
  statuses: IssueOption[],
): ProjectStatusGroup[] {
  return statuses.map((status) => ({
    status,
    projects: projects.filter((project) => project.status === status.value),
  }))
}

function flattenGroups(groups: ProjectStatusGroup[]) {
  return groups.flatMap((group) => group.projects)
}

export function moveProjectToStatus(
  projects: Project[],
  statuses: IssueOption[],
  activeId: string,
  targetStatus: string,
  targetIndex?: number,
) {
  const groups = groupProjects(projects, statuses)
  let active: Project | undefined
  for (const group of groups) {
    const index = group.projects.findIndex((project) => project.id === activeId)
    if (index >= 0) {
      active = group.projects.splice(index, 1)[0]
      break
    }
  }
  if (!active) {
    return projects
  }
  const targetGroup = groups.find(
    (group) => group.status.value === targetStatus,
  )
  if (!targetGroup) {
    return projects
  }
  const moved = { ...active, status: targetStatus }
  const index =
    targetIndex === undefined
      ? targetGroup.projects.length
      : Math.max(0, Math.min(targetIndex, targetGroup.projects.length))
  targetGroup.projects.splice(index, 0, moved)
  return flattenGroups(groups)
}

export function reorderProjectInStatus(
  projects: Project[],
  statuses: IssueOption[],
  activeId: string,
  overId: string,
) {
  const groups = groupProjects(projects, statuses)
  const group = groups.find((candidate) =>
    candidate.projects.some((project) => project.id === activeId),
  )
  if (!group) {
    return projects
  }
  const fromIndex = group.projects.findIndex(
    (project) => project.id === activeId,
  )
  const toIndex = group.projects.findIndex((project) => project.id === overId)
  if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) {
    return projects
  }
  const nextGroupProjects = [...group.projects]
  const [moved] = nextGroupProjects.splice(fromIndex, 1)
  nextGroupProjects.splice(toIndex, 0, moved)
  group.projects = nextGroupProjects
  return flattenGroups(groups)
}

export function projectsHaveChanged(
  current: Project[],
  previous: Project[],
) {
  if (current.length !== previous.length) {
    return true
  }
  return current.some(
    (project, index) =>
      project.id !== previous[index].id ||
      project.status !== previous[index].status,
  )
}
