import { useRef, useState } from "react"
import type { SubIssueDraft } from "@/registry/components/sub-issue-editor/types"

type SubIssueDefaults = {
  status: string
  priority: string
  assignee: string | null
  project: string
}

function createSubIssueDraft(
  id: number,
  defaults: SubIssueDefaults,
): SubIssueDraft {
  return {
    id,
    title: "",
    description: "",
    status: defaults.status,
    priority: defaults.priority,
    assignee: defaults.assignee,
    project: defaults.project,
    labels: [],
    dueDate: null,
    attachments: [],
  }
}

export function useSubIssues(defaults: SubIssueDefaults) {
  const nextId = useRef(0)
  const [items, setItems] = useState<SubIssueDraft[]>([])
  const [draft, setDraft] = useState<SubIssueDraft | null>(null)
  const [createMore, setCreateMore] = useState(false)

  function openDraft() {
    if (draft) {
      return
    }
    nextId.current += 1
    setDraft(createSubIssueDraft(nextId.current, defaults))
    setCreateMore(false)
  }

  function cancelDraft() {
    setDraft(null)
    setCreateMore(false)
  }

  function commitDraft() {
    if (!draft || !draft.title.trim()) {
      return
    }
    setItems((current) => [
      ...current,
      {
        ...draft,
        title: draft.title.trim(),
        description: draft.description.trim(),
      },
    ])
    if (createMore) {
      nextId.current += 1
      setDraft(createSubIssueDraft(nextId.current, defaults))
    } else {
      setDraft(null)
      setCreateMore(false)
    }
  }

  function moveItem(activeId: number, overId: number) {
    setItems((current) => {
      const oldIndex = current.findIndex((item) => item.id === activeId)
      const newIndex = current.findIndex((item) => item.id === overId)
      if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
        return current
      }
      const next = [...current]
      const [moved] = next.splice(oldIndex, 1)
      next.splice(newIndex, 0, moved)
      return next
    })
  }

  function removeItem(id: number) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function reset() {
    setItems([])
    setDraft(null)
    setCreateMore(false)
  }

  return {
    items,
    draft,
    createMore,
    openDraft,
    cancelDraft,
    commitDraft,
    moveItem,
    removeItem,
    reset,
    setDraft,
    setCreateMore,
  }
}
