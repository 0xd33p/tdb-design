"use client"

import { useState, type FormEvent } from "react"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { SubIssuesCard } from "@/registry/components/sub-issues-card/sub-issues-card"
import type { SubIssueListItem } from "@/registry/components/sub-issues-card/types"

type IssueDetailSubIssuesProps = {
  subIssues: SubIssueListItem[]
  statuses: IssueOption[]
  people: IssuePerson[]
  assignee: string | null
  onSubIssuesChange?: (value: SubIssueListItem[]) => void
}

export function IssueDetailSubIssues({
  subIssues,
  statuses,
  people,
  assignee,
  onSubIssuesChange,
}: IssueDetailSubIssuesProps) {
  const [addingSubIssue, setAddingSubIssue] = useState(false)
  const [subIssueTitle, setSubIssueTitle] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextTitle = subIssueTitle.trim()
    if (!nextTitle) {
      return
    }
    const nextId =
      subIssues.reduce((highest, item) => Math.max(highest, item.id), 0) + 1
    onSubIssuesChange?.([
      ...subIssues,
      {
        id: nextId,
        title: nextTitle,
        status: statuses[0]?.value ?? "backlog",
        assignee,
      },
    ])
    setSubIssueTitle("")
    setAddingSubIssue(false)
  }

  if (subIssues.length === 0 && !addingSubIssue) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2 h-7 w-fit gap-1.5 px-2 text-muted-foreground"
        onClick={() => setAddingSubIssue(true)}
      >
        <PlusIcon />
        Add sub-issues
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {subIssues.length > 0 ? (
        <SubIssuesCard
          subIssues={subIssues}
          people={people}
          className="mx-0 mb-0"
          onAdd={() => setAddingSubIssue(true)}
          onMove={(activeId, overId) => {
            const oldIndex = subIssues.findIndex(
              (item) => item.id === activeId,
            )
            const newIndex = subIssues.findIndex(
              (item) => item.id === overId,
            )
            if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
              return
            }
            const next = [...subIssues]
            const [moved] = next.splice(oldIndex, 1)
            next.splice(newIndex, 0, moved)
            onSubIssuesChange?.(next)
          }}
          onRemove={(id) =>
            onSubIssuesChange?.(subIssues.filter((item) => item.id !== id))
          }
        />
      ) : null}

      {addingSubIssue ? (
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-2 py-1.5"
        >
          <span className="shrink-0 [&_svg]:size-4">
            <StatusIcon value={statuses[0]?.value ?? "backlog"} />
          </span>
          <Input
            aria-label="Sub-issue title"
            placeholder="Sub-issue title"
            autoComplete="off"
            autoFocus
            value={subIssueTitle}
            onChange={(event) => setSubIssueTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setAddingSubIssue(false)
                setSubIssueTitle("")
              }
            }}
            className="h-7 flex-1 border-0 bg-transparent px-0 text-sm font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setAddingSubIssue(false)
              setSubIssueTitle("")
            }}
          >
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={!subIssueTitle.trim()}>
            Add
          </Button>
        </form>
      ) : null}
    </div>
  )
}
