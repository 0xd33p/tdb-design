import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import { Checkbox } from "@/components/ui/checkbox"
import { PriorityIcon } from "@/registry/components/issue-metadata/issue-icons"
import { labelDotClassName } from "@/registry/components/issue-metadata/label-colors"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import type { IssueListItem } from "./types"

type IssueBoardCardProps = {
  issue: IssueListItem
  priorities: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  selected: boolean
  onSelectedChange: (issueId: string, selected: boolean) => void
  onIssueOpen?: (issue: IssueListItem) => void
}

export function IssueBoardCard({
  issue,
  priorities,
  labelOptions,
  people,
  selected,
  onSelectedChange,
  onIssueOpen,
}: IssueBoardCardProps) {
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
  const hasMeta = issueLabels.length > 0 || person || issue.dueDate

  return (
    <li
      ref={setNodeRef}
      data-slot="issue-board-card"
      data-dragging={isDragging}
      className="group/card relative z-0 list-none data-[dragging=true]:z-10 data-[dragging=true]:opacity-60"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <div
        {...listeners}
        {...attributes}
        role="group"
        aria-label={`${issue.key} ${issue.title}`}
        data-dragging={isDragging}
        data-selected={selected}
        className="flex cursor-grab flex-col gap-2 rounded-lg border border-border bg-card p-2.5 text-card-foreground shadow-xs outline-none transition-colors hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-ring/30 active:cursor-grabbing data-[dragging=true]:bg-muted data-[selected=true]:border-primary/50 data-[selected=true]:bg-muted/40"
      >
        <div className="flex items-center gap-1.5">
          {hasPriority ? (
            <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
              <PriorityIcon value={issue.priority ?? "none"} />
              <span className="sr-only">{priorityLabel}</span>
            </span>
          ) : (
            <span className="size-4 shrink-0" aria-hidden="true" />
          )}
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {issue.key}
          </span>
          <span
            className="ml-auto flex size-5 shrink-0 items-center justify-center"
            onPointerDown={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
            onTouchStart={(event) => event.stopPropagation()}
          >
            <Checkbox
              checked={selected}
              aria-label={`Select ${issue.key}`}
              onCheckedChange={(checked) =>
                onSelectedChange(issue.id, checked === true)
              }
            />
          </span>
        </div>
        {onIssueOpen ? (
          <button
            type="button"
            className="min-w-0 rounded-sm text-left text-[13px] leading-snug font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/30"
            onClick={(event) => {
              event.stopPropagation()
              onIssueOpen(issue)
            }}
          >
            {issue.title}
          </button>
        ) : (
          <span className="min-w-0 text-[13px] leading-snug font-medium">
            {issue.title}
          </span>
        )}
        {hasMeta ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {issueLabels.map((label) => (
              <span
                key={label.value}
                className="flex h-5 items-center gap-1.5 rounded-md border border-border bg-muted/40 px-1.5 text-xs text-muted-foreground"
              >
                <span
                  className={`size-2 shrink-0 rounded-full ${labelDotClassName(label.color)}`}
                  aria-hidden="true"
                />
                {label.label}
              </span>
            ))}
            <span className="ml-auto flex items-center gap-1.5">
              {issue.dueDate ? (
                <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                  {issue.dueDate}
                </span>
              ) : null}
              {person ? (
                <PersonAvatar person={person} className="size-5 shrink-0" />
              ) : null}
            </span>
          </div>
        ) : null}
      </div>
    </li>
  )
}
