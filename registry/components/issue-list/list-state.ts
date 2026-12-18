import {
  closestCorners,
  pointerWithin,
  type CollisionDetection,
} from "@dnd-kit/core"

import type { IssueOption } from "@/registry/components/issue-metadata/types"
import type { IssueListItem } from "./types"

export type IssueStatusGroup = {
  status: IssueOption
  issues: IssueListItem[]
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

export function groupIssues(
  issues: IssueListItem[],
  statuses: IssueOption[],
): IssueStatusGroup[] {
  return statuses.map((status) => ({
    status,
    issues: issues.filter((issue) => issue.status === status.value),
  }))
}

function flattenGroups(groups: IssueStatusGroup[]) {
  return groups.flatMap((group) => group.issues)
}

export function moveIssueToStatus(
  issues: IssueListItem[],
  statuses: IssueOption[],
  activeId: string,
  targetStatus: string,
  targetIndex?: number,
) {
  const groups = groupIssues(issues, statuses)
  let active: IssueListItem | undefined
  for (const group of groups) {
    const index = group.issues.findIndex((issue) => issue.id === activeId)
    if (index >= 0) {
      active = group.issues.splice(index, 1)[0]
      break
    }
  }
  if (!active) {
    return issues
  }
  const targetGroup = groups.find(
    (group) => group.status.value === targetStatus,
  )
  if (!targetGroup) {
    return issues
  }
  const moved = { ...active, status: targetStatus }
  const index =
    targetIndex === undefined
      ? targetGroup.issues.length
      : Math.max(0, Math.min(targetIndex, targetGroup.issues.length))
  targetGroup.issues.splice(index, 0, moved)
  return flattenGroups(groups)
}

export function reorderIssueInStatus(
  issues: IssueListItem[],
  statuses: IssueOption[],
  activeId: string,
  overId: string,
) {
  const groups = groupIssues(issues, statuses)
  const group = groups.find((candidate) =>
    candidate.issues.some((issue) => issue.id === activeId),
  )
  if (!group) {
    return issues
  }
  const fromIndex = group.issues.findIndex((issue) => issue.id === activeId)
  const toIndex = group.issues.findIndex((issue) => issue.id === overId)
  if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) {
    return issues
  }
  const nextGroupIssues = [...group.issues]
  const [moved] = nextGroupIssues.splice(fromIndex, 1)
  nextGroupIssues.splice(toIndex, 0, moved)
  group.issues = nextGroupIssues
  return flattenGroups(groups)
}

export function issuesHaveChanged(
  current: IssueListItem[],
  previous: IssueListItem[],
) {
  if (current.length !== previous.length) {
    return true
  }
  return current.some(
    (issue, index) =>
      issue.id !== previous[index].id ||
      issue.status !== previous[index].status,
  )
}
