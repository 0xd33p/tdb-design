import { useState } from "react"

import { defaultWikiLabels, type WikiLabels } from "./wiki-labels"
import type {
  Wiki01Data,
  WikiPageRecord,
  WikiPerson,
  WikiRevisionRecord,
} from "./schema"

export type WikiDraft = {
  title: string
  summary: string
  body: string
}

export type WikiSaveInput = {
  title: string
  summary: string
  body: string
  reason: string
  conflict: boolean
}

type UseWikiPageOptions = {
  labels?: WikiLabels
  onSaveRevision?: (input: WikiSaveInput) => boolean | Promise<boolean>
}

function nextRevisionId(revisions: WikiRevisionRecord[]) {
  let index = revisions.length + 1
  while (revisions.some((revision) => revision.id === `revision-${index}`)) {
    index += 1
  }
  return `revision-${index}`
}

export function useWikiPage(
  data: Wiki01Data,
  options: UseWikiPageOptions = {},
) {
  const labels = options.labels ?? defaultWikiLabels
  const [page, setPage] = useState<WikiPageRecord>(() => data.wiki.page)
  const [revisions, setRevisions] = useState<WikiRevisionRecord[]>(
    () => data.wiki.page.revisions,
  )
  const [draft, setDraft] = useState<WikiDraft>(() => ({
    title: page.title,
    summary: page.summary,
    body: page.body,
  }))
  const [reason, setReason] = useState("")
  const [conflict, setConflict] = useState(false)
  const currentUser: WikiPerson =
    data.wiki.people.find((person) => person.name === data.user.name) ?? {
      id: "current-user",
      name: data.user.name,
      avatarUrl: data.user.avatar,
    }
  const canUpdate = page.canUpdate !== false
  const pendingRevision = revisions.find(
    (revision) => revision.status === "pending",
  )
  const hasPending = Boolean(page.hasPending || pendingRevision)
  const pendingRevisionId = pendingRevision?.id ?? page.pendingRevisionId

  function updateDraft(patch: Partial<WikiDraft>) {
    setDraft((current) => ({ ...current, ...patch }))
  }

  function resetForm() {
    setDraft({
      title: page.title,
      summary: page.summary,
      body: page.body,
    })
    setReason("")
    setConflict(false)
  }

  async function saveRevision() {
    if (!canUpdate) {
      return false
    }
    const title = draft.title.trim()
    const summary = draft.summary.trim()
    const body = draft.body.trim()
    const nextReason = reason.trim()
    if (!title || !summary || !body || !nextReason) {
      return false
    }
    if (options.onSaveRevision) {
      const saved = await options.onSaveRevision({
        title,
        summary,
        body,
        reason: nextReason,
        conflict,
      })
      if (saved === false) {
        return false
      }
    }
    const nextRevision: WikiRevisionRecord = {
      id: nextRevisionId(revisions),
      status: conflict ? "pending" : "applied",
      author: currentUser.id,
      createdAt: labels.common.now,
      reason: nextReason,
      conflict,
      snapshot: {
        title,
        type: page.type,
        summary,
        scope: page.scope,
        body,
        avoidTerms: page.avoidTerms,
      },
    }
    setRevisions((current) => [nextRevision, ...current])
    if (conflict) {
      setDraft({
        title: page.title,
        summary: page.summary,
        body: page.body,
      })
    } else {
      setPage((current) => ({
        ...current,
        title,
        summary,
        body,
        updatedAt: labels.common.justNow,
      }))
      setDraft({ title, summary, body })
    }
    setReason("")
    setConflict(false)
    return true
  }

  return {
    page: {
      ...page,
      hasPending,
      pendingRevisionId,
    },
    revisions,
    draft,
    reason,
    conflict,
    canUpdate,
    currentUser,
    updateDraft,
    setReason,
    setConflict,
    saveRevision,
    resetForm,
  }
}
