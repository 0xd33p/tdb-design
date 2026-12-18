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
import { ProjectStatusGroup } from "./project-list-group"
import {
  groupProjects,
  moveProjectToStatus,
  projectsHaveChanged,
  reorderProjectInStatus,
  statusFromDroppableId,
} from "./project-list-state"
import type { ProjectListProps } from "./project-list-types"

export type { ProjectListProps } from "./project-list-types"

const defaultSelectionLabels = {
  selected: "{selected} projects selected",
  selectedOne: "{selected} project selected",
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

export function ProjectList({
  projects: initialProjects,
  statuses,
  healthOptions,
  labelOptions = [],
  people = [],
  onProjectsChange,
  onStatusChange,
  onProjectOpen,
  onAddProject,
  onSelectionChange,
  onDeleteProjects,
  selectionLabels,
}: ProjectListProps) {
  const dndId = useId()
  const [projects, setProjects] = useState(initialProjects)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [syncedProjects, setSyncedProjects] = useState(initialProjects)
  if (syncedProjects !== initialProjects) {
    setSyncedProjects(initialProjects)
    setProjects(initialProjects)
  }
  const dragStartProjects = useRef<ProjectListProps["projects"] | null>(null)
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )
  const groups = groupProjects(projects, statuses)
  const selectedProjects = projects.filter((project) =>
    selectedIds.includes(project.id),
  )

  function handleDragStart() {
    dragStartProjects.current = projects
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
    setProjects((current) => {
      const activeProject = current.find((project) => project.id === activeId)
      if (!activeProject) {
        return current
      }
      const targetStatus = statusFromDroppableId(overId)
      if (targetStatus) {
        if (activeProject.status === targetStatus) {
          return current
        }
        return moveProjectToStatus(
          current,
          statuses,
          activeId,
          targetStatus,
        )
      }
      const overProject = current.find((project) => project.id === overId)
      if (!overProject || activeProject.status === overProject.status) {
        return current
      }
      const targetGroup = groupProjects(current, statuses).find(
        (group) => group.status.value === overProject.status,
      )
      const targetIndex =
        targetGroup?.projects.findIndex(
          (project) => project.id === overId,
        ) ?? -1
      return moveProjectToStatus(
        current,
        statuses,
        activeId,
        overProject.status,
        targetIndex < 0 ? undefined : targetIndex,
      )
    })
  }

  function handleDragEnd(event: DragEndEvent) {
    const startProjects = dragStartProjects.current
    dragStartProjects.current = null
    if (!startProjects) {
      return
    }
    const { active, over } = event
    const activeId = String(active.id)
    let next = projects

    if (over && String(over.id) !== activeId) {
      const overId = String(over.id)
      const activeProject = projects.find(
        (project) => project.id === activeId,
      )
      const targetStatus = statusFromDroppableId(overId)
      if (targetStatus) {
        if (activeProject && activeProject.status !== targetStatus) {
          next = moveProjectToStatus(
            projects,
            statuses,
            activeId,
            targetStatus,
          )
        }
      } else {
        const overProject = projects.find((project) => project.id === overId)
        if (activeProject && overProject) {
          if (activeProject.status === overProject.status) {
            next = reorderProjectInStatus(
              projects,
              statuses,
              activeId,
              overId,
            )
          } else {
            const targetGroup = groupProjects(projects, statuses).find(
              (group) => group.status.value === overProject.status,
            )
            const targetIndex =
              targetGroup?.projects.findIndex(
                (project) => project.id === overId,
              ) ?? -1
            next = moveProjectToStatus(
              projects,
              statuses,
              activeId,
              overProject.status,
              targetIndex < 0 ? undefined : targetIndex,
            )
          }
        }
      }
    }

    if (next !== projects) {
      setProjects(next)
    }
    if (!projectsHaveChanged(next, startProjects)) {
      return
    }
    onProjectsChange?.(next)
    const movedProject = next.find((project) => project.id === activeId)
    const originalProject = startProjects.find(
      (project) => project.id === activeId,
    )
    if (
      movedProject &&
      originalProject &&
      movedProject.status !== originalProject.status
    ) {
      onStatusChange?.(movedProject, movedProject.status)
    }
  }

  function handleDragCancel() {
    const startProjects = dragStartProjects.current
    dragStartProjects.current = null
    if (startProjects) {
      setProjects(startProjects)
    }
  }

  function handleSelectedChange(projectId: string, selected: boolean) {
    const next = selected
      ? selectedIds.includes(projectId)
        ? selectedIds
        : [...selectedIds, projectId]
      : selectedIds.filter((id) => id !== projectId)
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
    if (selectedProjects.length === 0) {
      return
    }
    const nextProjects = projects.filter(
      (project) => !selectedIds.includes(project.id),
    )
    setProjects(nextProjects)
    setSelectedIds([])
    onSelectionChange?.([])
    onDeleteProjects?.(selectedProjects)
    onProjectsChange?.(nextProjects)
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
        <div data-slot="project-list" className="flex flex-col gap-3">
          {groups.map((group) => (
            <ProjectStatusGroup
              key={group.status.value}
              status={group.status}
              projects={group.projects}
              healthOptions={healthOptions}
              labelOptions={labelOptions}
              people={people}
              selectedIds={selectedIds}
              onSelectedChange={handleSelectedChange}
              onProjectOpen={onProjectOpen}
              onAddProject={onAddProject}
            />
          ))}
        </div>
      </DndContext>
      <SelectionBar
        selectedCount={selectedProjects.length}
        labels={{ ...defaultSelectionLabels, ...selectionLabels }}
        onDelete={handleDeleteSelected}
        onClearSelection={handleClearSelection}
      />
    </>
  )
}
