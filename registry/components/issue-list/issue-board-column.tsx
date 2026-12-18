import { useId } from "react"
import { useDroppable } from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { IssueBoardCard } from "./issue-board-card"
import { statusDroppableId } from "./list-state"
import type { IssueListItem } from "./types"

type IssueBoardColumnProps = {
  status: IssueOption
  issues: IssueListItem[]
  priorities: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  selectedIds: string[]
  onSelectedChange: (issueId: string, selected: boolean) => void
  onIssueOpen?: (issue: IssueListItem) => void
  onAddIssue?: (status: string) => void
}

export function IssueBoardColumn({
  status,
  issues,
  priorities,
  labelOptions,
  people,
  selectedIds,
  onSelectedChange,
  onIssueOpen,
  onAddIssue,
}: IssueBoardColumnProps) {
  const headingId = useId()
  const listId = useId()
  const { setNodeRef, isOver } = useDroppable({
    id: statusDroppableId(status.value),
  })

  return (
    <section
      ref={setNodeRef}
      aria-labelledby={headingId}
      data-slot="issue-board-column"
      data-status={status.value}
      data-over={isOver}
      className="flex w-72 max-w-[85vw] shrink-0 snap-start flex-col rounded-xl bg-muted/40 p-1.5 transition-colors data-[over=true]:bg-muted/70"
    >
      <header className="flex h-9 items-center gap-1.5 px-1">
        <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
          <StatusIcon value={status.value} />
        </span>
        <h2 id={headingId} className="text-[13px] font-semibold">
          {status.label}
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {issues.length}
        </span>
        {onAddIssue ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Add issue to ${status.label}`}
            className="ml-auto shrink-0 text-muted-foreground"
            onClick={() => onAddIssue(status.value)}
          >
            <PlusIcon />
          </Button>
        ) : null}
      </header>
      <SortableContext
        id={status.value}
        items={issues.map((issue) => issue.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul id={listId} className="flex min-h-16 flex-col gap-1.5 px-0.5 pb-1">
          {issues.map((issue) => (
            <IssueBoardCard
              key={issue.id}
              issue={issue}
              priorities={priorities}
              labelOptions={labelOptions}
              people={people}
              selected={selectedIds.includes(issue.id)}
              onSelectedChange={onSelectedChange}
              onIssueOpen={onIssueOpen}
            />
          ))}
          {issues.length === 0 ? (
            <li className="flex h-20 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
              No issues
            </li>
          ) : null}
        </ul>
      </SortableContext>
    </section>
  )
}
