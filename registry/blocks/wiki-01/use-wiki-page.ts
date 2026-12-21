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

function nextVersion(revisions: WikiRevisionRecord[]) {
  return (
    revisions.reduce(
      (latest, revision) => Math.max(latest, revision.version ?? 0),
      0,
    ) + 1
  )
}

function withRevision(
  revisions: WikiRevisionRecord[],
  revision: WikiRevisionRecord,
) {
  const next = [revision, ...revisions]
  const applied = next.filter((item) => item.status === "applied")
  if (applied.length <= 5) {
    return next
  }
  const stale = new Set(applied.slice(5).map((item) => item.id))
  return next.filter((item) => !stale.has(item.id))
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
  const isDirty =
    draft.title.trim() !== page.title ||
    draft.summary.trim() !== page.summary ||
    draft.body.trim() !== page.body.trim()

  function updateDraft(patch: Partial<WikiDraft>) {
    setDraft((current) => ({ ...current, ...patch }))
  }

  async function saveRevision() {
    if (!canUpdate) {
      return false
    }
    const title = draft.title.trim()
    const summary = draft.summary.trim()
    const body = draft.body.trim()
    if (!title || !summary || !body) {
      return false
    }
    if (options.onSaveRevision) {
      const saved = await options.onSaveRevision({
        title,
        summary,
        body,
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
      version: conflict ? undefined : nextVersion(revisions),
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
    setRevisions((current) => withRevision(current, nextRevision))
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
    conflict,
    canUpdate,
    currentUser,
    isDirty,
    updateDraft,
    setConflict,
    saveRevision,
  }
}
