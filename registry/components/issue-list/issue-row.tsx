import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVerticalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PriorityIcon } from "@/registry/components/issue-metadata/issue-icons"
import { labelDotClassName } from "@/registry/components/issue-metadata/label-colors"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import type { IssueListItem } from "./types"

type IssueListRowProps = {
  issue: IssueListItem
  priorities: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
}

export function IssueListRow({
  issue,
  priorities,
  labelOptions,
  people,
}: IssueListRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: issue.id })
  const priority = priorities.find((option) => option.value === issue.priority)
  const person = people.find((candidate) => candidate.id === issue.assignee)
  const issueLabels = (issue.labels ?? [])
    .map((value) => labelOptions.find((option) => option.value === value))
    .filter((option): option is IssueOption => option !== undefined)
  const hasPriority = Boolean(issue.priority && issue.priority !== "none")
  const priorityLabel = hasPriority
    ? (priority?.label ?? issue.priority ?? "")
    : ""

  return (
    <li
      ref={setNodeRef}
      data-slot="issue-list-row"
      data-dragging={isDragging}
      className="relative z-0 list-none data-[dragging=true]:z-10 data-[dragging=true]:opacity-60"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <div
        {...listeners}
        data-dragging={isDragging}
        className="-mx-2 flex cursor-grab items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted/60 active:cursor-grabbing data-[dragging=true]:bg-muted"
      >
        <Button
          {...attributes}
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Drag ${issue.key} to change status`}
          className="shrink-0 cursor-grab touch-none text-muted-foreground hover:bg-transparent active:cursor-grabbing"
        >
          <GripVerticalIcon />
        </Button>
        <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
          {hasPriority ? (
            <>
              <PriorityIcon value={issue.priority ?? "none"} />
              <span className="sr-only">{priorityLabel}</span>
            </>
          ) : null}
        </span>
        <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
          {issue.key}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-medium">
          {issue.title}
        </span>
        {issueLabels.length > 0 ? (
          <span className="hidden shrink-0 items-center gap-2 md:flex">
            {issueLabels.map((label) => (
              <span
                key={label.value}
                className="flex items-center gap-1 text-xs text-muted-foreground"
              >
                <span
                  className={`size-2 shrink-0 rounded-full ${labelDotClassName(label.color)}`}
                  aria-hidden="true"
                />
                {label.label}
              </span>
            ))}
          </span>
        ) : null}
        {issue.dueDate ? (
          <span className="hidden shrink-0 text-xs text-muted-foreground lg:inline">
            {issue.dueDate}
          </span>
        ) : null}
        {person ? (
          <PersonAvatar person={person} className="size-5 shrink-0" />
        ) : (
          <span className="size-5 shrink-0" aria-hidden="true" />
        )}
      </div>
    </li>
  )
}
