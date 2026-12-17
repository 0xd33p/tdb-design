"use client"

import { useRef, useState } from "react"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { SubIssueEditor } from "@/registry/components/sub-issue-editor/sub-issue-editor"
import type { SubIssueDraft } from "@/registry/components/sub-issue-editor/types"
import { SubIssuesCard } from "@/registry/components/sub-issues-card/sub-issues-card"
import type { SubIssueListItem } from "@/registry/components/sub-issues-card/types"

type IssueDetailSubIssuesProps = {
  subIssues: SubIssueListItem[]
  statuses: IssueOption[]
  priorities: IssueOption[]
  projects: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  teamName: string
  assignee: string | null
  project?: string | null
  onSubIssuesChange?: (value: SubIssueListItem[]) => void
}

export function IssueDetailSubIssues({
  subIssues,
  statuses,
  priorities,
  projects,
  labelOptions,
  people,
  teamName,
  assignee,
  project,
  onSubIssuesChange,
}: IssueDetailSubIssuesProps) {
  const [draft, setDraft] = useState<SubIssueDraft | null>(null)
  const [createMore, setCreateMore] = useState(false)
  const nextId = useRef(0)

  function createDraft(id: number): SubIssueDraft {
    return {
      id,
      title: "",
      description: "",
      status: statuses[0]?.value ?? "backlog",
      priority: "none",
      assignee,
      project: project ?? "",
      labels: [],
      dueDate: null,
      attachments: [],
    }
  }

  function openDraft() {
    if (draft) {
      return
    }
    nextId.current =
      Math.max(nextId.current, ...subIssues.map((item) => item.id), 0) + 1
    setDraft(createDraft(nextId.current))
    setCreateMore(false)
  }

  function cancelDraft() {
    setDraft(null)
    setCreateMore(false)
  }

  function addSubIssue() {
    if (!draft || !draft.title.trim()) {
      return
    }
    onSubIssuesChange?.([
      ...subIssues,
      {
        ...draft,
        title: draft.title.trim(),
        description: draft.description.trim(),
      },
    ])
    if (createMore) {
      nextId.current += 1
      setDraft(createDraft(nextId.current))
    } else {
      setDraft(null)
      setCreateMore(false)
    }
  }

  if (subIssues.length === 0 && !draft) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2 h-7 w-fit gap-1.5 px-2 text-muted-foreground"
        onClick={openDraft}
      >
        <PlusIcon />
        Add sub-issues
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {draft ? (
        <SubIssueEditor
          key={draft.id}
          value={draft}
          statuses={statuses}
          priorities={priorities}
          projects={projects}
          labelOptions={labelOptions}
          people={people}
          teamName={teamName}
          createMore={createMore}
          className="mx-0 mb-0"
          onChange={setDraft}
          onCancel={cancelDraft}
          onAdd={addSubIssue}
          onCreateMoreChange={setCreateMore}
        />
      ) : (
        <SubIssuesCard
          subIssues={subIssues}
          people={people}
          className="mx-0 mb-0"
          onAdd={openDraft}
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
      )}
    </div>
  )
}
