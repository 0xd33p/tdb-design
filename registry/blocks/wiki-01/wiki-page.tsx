"use client"

import { useState, type ReactNode } from "react"

import type { CompareTarget } from "./compare/compare-model"
import type { WikiPageRecord, WikiPerson, WikiRevisionRecord } from "./schema"
import type { WikiDraft } from "./use-wiki-page"
import { WikiEditor } from "./wiki-editor"
import { WikiProperties } from "./wiki-properties"

type WikiPageProps = {
  page: WikiPageRecord
  revisions: WikiRevisionRecord[]
  draft: WikiDraft
  reason: string
  conflict: boolean
  people: WikiPerson[]
  currentUser: WikiPerson
  canUpdate: boolean
  defaultEditing: boolean
  onDraftChange: (patch: Partial<WikiDraft>) => void
  onReasonChange: (value: string) => void
  onConflictChange: (value: boolean) => void
  onResetForm: () => void
  onSave: () => Promise<boolean>
  onReviewPending?: () => void
  onCompare?: (target?: CompareTarget) => void
  onRestoreRevision?: (revisionId: string) => void | Promise<void>
  renderBody?: (body: string) => ReactNode
  onOpenPage?: (slug: string) => void
  onOpenSource?: (sourceId: string) => void
}

export function WikiPage({
  page,
  revisions,
  draft,
  reason,
  conflict,
  people,
  currentUser,
  canUpdate,
  defaultEditing,
  onDraftChange,
  onReasonChange,
  onConflictChange,
  onResetForm,
  onSave,
  onReviewPending,
  onCompare,
  onRestoreRevision,
  renderBody,
  onOpenPage,
  onOpenSource,
}: WikiPageProps) {
  const [editing, setEditing] = useState(defaultEditing)

  async function handleSave() {
    const saved = await onSave()
    if (saved && !defaultEditing) {
      setEditing(false)
    }
    return saved
  }

  function handleCancel() {
    onResetForm()
    setEditing(false)
  }

  return (
    <div
      data-slot="wiki-page"
      className="mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-12"
    >
      <WikiEditor
        page={page}
        revisions={revisions}
        draft={draft}
        reason={reason}
        conflict={conflict}
        people={people}
        currentUser={currentUser}
        canUpdate={canUpdate}
        editing={editing}
        onDraftChange={onDraftChange}
        onReasonChange={onReasonChange}
        onConflictChange={onConflictChange}
        onSave={handleSave}
        onStartEditing={() => setEditing(true)}
        onCancelEditing={defaultEditing ? undefined : handleCancel}
        onReviewPending={onReviewPending}
        onCompare={onCompare}
        onRestoreRevision={onRestoreRevision}
        renderBody={renderBody}
      />
      <WikiProperties
        page={page}
        people={people}
        currentUser={currentUser}
        onOpenPage={onOpenPage}
        onOpenSource={onOpenSource}
      />
    </div>
  )
}
