import { useId, useState } from "react"
import { useDroppable } from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { ChevronRightIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { IssueListRow } from "./issue-row"
import { statusDroppableId } from "./list-state"
import type { IssueListItem } from "./types"

type IssueStatusGroupProps = {
  status: IssueOption
  issues: IssueListItem[]
  defaultCollapsed?: boolean
  priorities: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  selectedIds: string[]
  onSelectedChange: (issueId: string, selected: boolean) => void
  onIssueOpen?: (issue: IssueListItem) => void
  onAddIssue?: (status: string) => void
}

export function IssueStatusGroup({
  status,
  issues,
  defaultCollapsed = false,
  priorities,
  labelOptions,
  people,
  selectedIds,
  onSelectedChange,
  onIssueOpen,
  onAddIssue,
}: IssueStatusGroupProps) {
  const headingId = useId()
  const listId = useId()
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const { setNodeRef, isOver } = useDroppable({
    id: statusDroppableId(status.value),
  })

  return (
    <section
      ref={setNodeRef}
      aria-labelledby={headingId}
      data-slot="issue-status-group"
      data-status={status.value}
      data-over={isOver}
      className="flex flex-col rounded-xl p-1 transition-colors data-[over=true]:bg-muted/40"
    >
      <header className="flex h-9 items-center gap-1 rounded-lg bg-muted/60 px-1.5">
        <Button
          type="button"
          variant="ghost"
          aria-expanded={!collapsed}
          aria-controls={listId}
          aria-label={`${collapsed ? "Expand" : "Collapse"} ${status.label}`}
          className="size-5 shrink-0 text-muted-foreground"
          onClick={() => setCollapsed((current) => !current)}
        >
          <ChevronRightIcon
            className={
              collapsed
                ? "size-4"
                : "size-4 rotate-90 transition-transform"
            }
          />
        </Button>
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
            aria-label={`Add issue to ${status.label}`}
            className="ml-auto shrink-0 text-muted-foreground"
            onClick={() => onAddIssue(status.value)}
          >
            <PlusIcon />
          </Button>
        ) : null}
      </header>
      {!collapsed ? (
        <SortableContext
          id={status.value}
          items={issues.map((issue) => issue.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul id={listId} className="mt-1 flex flex-col">
            {issues.map((issue) => (
              <IssueListRow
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
              <li className="flex h-9 items-center px-2 text-xs text-muted-foreground">
                No issues
              </li>
            ) : null}
          </ul>
        </SortableContext>
      ) : null}
    </section>
  )
}
