"use client"

import { useId, useRef, useState } from "react"
import {
  closestCorners,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"

import { SelectionBar } from "@/registry/components/selection-bar/selection-bar"
import { IssueStatusGroup } from "./issue-list-group"
import {
  groupIssues,
  issuesHaveChanged,
  moveIssueToStatus,
  reorderIssueInStatus,
  statusFromDroppableId,
} from "./list-state"
import type { IssueListProps, IssueListItem } from "./types"

export type { IssueListItem, IssueListProps } from "./types"

const defaultSelectionLabels = {
  selected: "{selected} issues selected",
  selectedOne: "{selected} issue selected",
  deleteSelected: "Delete",
  clearSelection: "Clear selection",
}

const collisionDetection: CollisionDetection = (args) => {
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

export function IssueList({
  issues: initialIssues,
  statuses,
  priorities = [],
  labelOptions = [],
  people = [],
  onIssuesChange,
  onStatusChange,
  onIssueOpen,
  onAddIssue,
  onSelectionChange,
  onDeleteIssues,
  selectionLabels,
}: IssueListProps) {
  const dndId = useId()
  const [issues, setIssues] = useState(initialIssues)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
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
  const selectedIssues = issues.filter((issue) =>
    selectedIds.includes(issue.id),
  )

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

  function handleSelectedChange(issueId: string, selected: boolean) {
    const next = selected
      ? selectedIds.includes(issueId)
        ? selectedIds
        : [...selectedIds, issueId]
      : selectedIds.filter((id) => id !== issueId)
    if (next === selectedIds) {
      return
    }
    setSelectedIds(next)
    onSelectionChange?.(next)
  }

  function handleClearSelection() {
    if (selectedIds.length === 0) {
      return
    }
    setSelectedIds([])
    onSelectionChange?.([])
  }

  function handleDeleteSelected() {
    if (selectedIssues.length === 0) {
      return
    }
    const nextIssues = issues.filter(
      (issue) => !selectedIds.includes(issue.id),
    )
    setIssues(nextIssues)
    setSelectedIds([])
    onSelectionChange?.([])
    onDeleteIssues?.(selectedIssues)
    onIssuesChange?.(nextIssues)
  }

  return (
    <>
      <DndContext
        id={dndId}
        collisionDetection={collisionDetection}
        modifiers={[restrictToVerticalAxis]}
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div data-slot="issue-list" className="flex flex-col gap-3">
          {groups.map((group) => (
            <IssueStatusGroup
              key={group.status.value}
              status={group.status}
              issues={group.issues}
              priorities={priorities}
              labelOptions={labelOptions}
              people={people}
              selectedIds={selectedIds}
              onSelectedChange={handleSelectedChange}
              onIssueOpen={onIssueOpen}
              onAddIssue={onAddIssue}
            />
          ))}
        </div>
      </DndContext>
      <SelectionBar
        selectedCount={selectedIssues.length}
        labels={{ ...defaultSelectionLabels, ...selectionLabels }}
        onDelete={handleDeleteSelected}
        onClearSelection={handleClearSelection}
      />
    </>
  )
}
