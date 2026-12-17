import { useId } from "react"
import { useDroppable } from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"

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
  priorities: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
}

export function IssueStatusGroup({
  status,
  issues,
  priorities,
  labelOptions,
  people,
}: IssueStatusGroupProps) {
  const headingId = useId()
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
      <header className="flex items-center gap-2 px-2 py-1.5">
        <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-4">
          <StatusIcon value={status.value} />
        </span>
        <h2 id={headingId} className="text-sm font-medium">
          {status.label}
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {issues.length}
        </span>
      </header>
      <SortableContext
        id={status.value}
        items={issues.map((issue) => issue.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className="flex flex-col gap-0.5">
          {issues.map((issue) => (
            <IssueListRow
              key={issue.id}
              issue={issue}
              priorities={priorities}
              labelOptions={labelOptions}
              people={people}
            />
          ))}
          {issues.length === 0 ? (
            <li className="flex h-11 items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground">
              No issues
            </li>
          ) : null}
        </ul>
      </SortableContext>
    </section>
  )
}
