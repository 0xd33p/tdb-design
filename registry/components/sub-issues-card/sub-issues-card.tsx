"use client"

import { useId, useState } from "react"
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import {
  sortableKeyboardCoordinates,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  ChevronDownIcon,
  EllipsisIcon,
  GripVerticalIcon,
  PlusIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import type { SubIssueListItem } from "./types"

type SubIssuesCardProps = {
  subIssues: SubIssueListItem[]
  people: IssuePerson[]
  className?: string
  onAdd: () => void
  onMove: (activeId: number, overId: number) => void
  onRemove: (id: number) => void
}

type SortableSubIssueRowProps = {
  subIssue: SubIssueListItem
  people: IssuePerson[]
  onRemove: (id: number) => void
}

function SortableSubIssueRow({
  subIssue,
  people,
  onRemove,
}: SortableSubIssueRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: subIssue.id })
  const assignee = people.find((person) => person.id === subIssue.assignee)

  return (
    <li
      ref={setNodeRef}
      data-dragging={isDragging}
      className="relative z-0 -mx-2 flex items-center justify-between gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-muted data-[dragging=true]:z-10 data-[dragging=true]:bg-muted data-[dragging=true]:opacity-80"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <div className="flex min-w-0 items-center gap-1.5">
        <Button
          {...attributes}
          {...listeners}
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Reorder ${subIssue.title}`}
          className="size-6 cursor-grab touch-none text-muted-foreground hover:bg-transparent active:cursor-grabbing"
        >
          <GripVerticalIcon className="size-3 text-muted-foreground" />
        </Button>
        <span className="shrink-0 [&_svg]:size-4">
          <StatusIcon value={subIssue.status} />
        </span>
        <span className="truncate text-sm font-medium">{subIssue.title}</span>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {assignee ? (
          <PersonAvatar person={assignee} className="size-6" />
        ) : null}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`More options for ${subIssue.title}`}
              />
            }
          >
            <EllipsisIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              variant="destructive"
              onClick={() => onRemove(subIssue.id)}
            >
              Remove sub-issue
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </li>
  )
}

export function SubIssuesCard({
  subIssues,
  people,
  className,
  onAdd,
  onMove,
  onRemove,
}: SubIssuesCardProps) {
  const sortableId = useId()
  const [expanded, setExpanded] = useState(true)
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!active || !over || active.id === over.id) {
      return
    }
    onMove(Number(active.id), Number(over.id))
  }

  return (
    <div
      className={cn(
        "mx-5 mb-4 flex flex-col gap-2 rounded-2xl border border-border/60 bg-muted/40 p-4",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-2"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          Sub-issues
          <span className="text-muted-foreground">{subIssues.length}</span>
          <ChevronDownIcon
            className={
              expanded ? "transition-transform" : "-rotate-90 transition-transform"
            }
          />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-mr-2 text-muted-foreground"
          onClick={onAdd}
        >
          <PlusIcon />
          Add
        </Button>
      </div>
      {expanded ? (
        <DndContext
          id={sortableId}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis]}
          sensors={sensors}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={subIssues.map((subIssue) => subIssue.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="flex flex-col">
              {subIssues.map((subIssue) => (
                <SortableSubIssueRow
                  key={subIssue.id}
                  subIssue={subIssue}
                  people={people}
                  onRemove={onRemove}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      ) : null}
    </div>
  )
}
