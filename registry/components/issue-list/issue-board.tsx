"use client"

import { useId, useRef, useState } from "react"
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"

import { IssueBoardColumn } from "./issue-board-column"
import {
  groupIssues,
  issuesHaveChanged,
  moveIssueToStatus,
  reorderIssueInStatus,
  statusCollisionDetection,
  statusFromDroppableId,
} from "./list-state"
import type { IssueListItem, IssueListProps } from "./types"

type IssueBoardProps = Omit<
  IssueListProps,
  | "defaultCollapsedStatuses"
  | "onSelectionChange"
  | "onDeleteIssues"
  | "selectionLabels"
>

export function IssueBoard({
  issues: initialIssues,
  statuses,
  priorities = [],
  labelOptions = [],
  people = [],
  onIssuesChange,
  onStatusChange,
  onIssueOpen,
  onAddIssue,
}: IssueBoardProps) {
  const dndId = useId()
  const [issues, setIssues] = useState(initialIssues)
  const [syncedIssues, setSyncedIssues] = useState(initialIssues)
  if (syncedIssues !== initialIssues) {
    setSyncedIssues(initialIssues)
    setIssues(initialIssues)
  }
  const dragStartIssues = useRef<IssueListItem[] | null>(null)
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )
  const groups = groupIssues(issues, statuses)

  function handleDragStart() {
    dragStartIssues.current = issues
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event
    if (!over) {
      return
    }
    const activeId = String(active.id)
    const overId = String(over.id)
    if (activeId === overId) {
      return
    }
    setIssues((current) => {
      const activeIssue = current.find((issue) => issue.id === activeId)
      if (!activeIssue) {
        return current
      }
      const targetStatus = statusFromDroppableId(overId)
      if (targetStatus) {
        if (activeIssue.status === targetStatus) {
          return current
        }
        return moveIssueToStatus(
          current,
          statuses,
          activeId,
          targetStatus,
        )
      }
      const overIssue = current.find((issue) => issue.id === overId)
      if (!overIssue || activeIssue.status === overIssue.status) {
        return current
      }
      const targetGroup = groupIssues(current, statuses).find(
        (group) => group.status.value === overIssue.status,
      )
      const targetIndex =
        targetGroup?.issues.findIndex((issue) => issue.id === overId) ?? -1
      return moveIssueToStatus(
        current,
        statuses,
        activeId,
        overIssue.status,
        targetIndex < 0 ? undefined : targetIndex,
      )
    })
  }

  function handleDragEnd(event: DragEndEvent) {
    const startIssues = dragStartIssues.current
    dragStartIssues.current = null
    if (!startIssues) {
      return
    }
    const { active, over } = event
    const activeId = String(active.id)
    let next = issues

    if (over && String(over.id) !== activeId) {
      const overId = String(over.id)
      const activeIssue = issues.find((issue) => issue.id === activeId)
      const targetStatus = statusFromDroppableId(overId)
      if (targetStatus) {
        if (activeIssue && activeIssue.status !== targetStatus) {
          next = moveIssueToStatus(issues, statuses, activeId, targetStatus)
        }
      } else {
        const overIssue = issues.find((issue) => issue.id === overId)
        if (activeIssue && overIssue) {
          if (activeIssue.status === overIssue.status) {
            next = reorderIssueInStatus(issues, statuses, activeId, overId)
          } else {
            const targetGroup = groupIssues(issues, statuses).find(
              (group) => group.status.value === overIssue.status,
            )
            const targetIndex =
              targetGroup?.issues.findIndex((issue) => issue.id === overId) ??
              -1
            next = moveIssueToStatus(
              issues,
              statuses,
              activeId,
              overIssue.status,
              targetIndex < 0 ? undefined : targetIndex,
            )
          }
        }
      }
    }

    if (next !== issues) {
      setIssues(next)
    }
    if (!issuesHaveChanged(next, startIssues)) {
      return
    }
    onIssuesChange?.(next)
    const movedIssue = next.find((issue) => issue.id === activeId)
    const originalIssue = startIssues.find((issue) => issue.id === activeId)
    if (
      movedIssue &&
      originalIssue &&
      movedIssue.status !== originalIssue.status
    ) {
      onStatusChange?.(movedIssue, movedIssue.status)
    }
  }

  function handleDragCancel() {
    const startIssues = dragStartIssues.current
    dragStartIssues.current = null
    if (startIssues) {
      setIssues(startIssues)
    }
  }

  return (
    <DndContext
      id={dndId}
      collisionDetection={statusCollisionDetection}
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div
        data-slot="issue-board"
        className="flex items-start gap-3 overflow-x-auto pb-2"
      >
        {groups.map((group) => (
          <IssueBoardColumn
            key={group.status.value}
            status={group.status}
            issues={group.issues}
            priorities={priorities}
            labelOptions={labelOptions}
            people={people}
            onIssueOpen={onIssueOpen}
            onAddIssue={onAddIssue}
          />
        ))}
      </div>
    </DndContext>
  )
}
