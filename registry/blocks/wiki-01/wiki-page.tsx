"use client"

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
  onDraftChange: (patch: Partial<WikiDraft>) => void
  onReasonChange: (value: string) => void
  onConflictChange: (value: boolean) => void
  onSave: () => boolean
  onReviewPending?: () => void
  onCompare?: (target?: CompareTarget) => void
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
  onDraftChange,
  onReasonChange,
  onConflictChange,
  onSave,
  onReviewPending,
  onCompare,
}: WikiPageProps) {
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
        onDraftChange={onDraftChange}
        onReasonChange={onReasonChange}
        onConflictChange={onConflictChange}
        onSave={onSave}
        onReviewPending={onReviewPending}
        onCompare={onCompare}
      />
      <WikiProperties page={page} people={people} currentUser={currentUser} />
    </div>
  )
}
