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
  conflict: boolean
  people: WikiPerson[]
  currentUser: WikiPerson
  canUpdate: boolean
  isDirty: boolean
  onDraftChange: (patch: Partial<WikiDraft>) => void
  onConflictChange: (value: boolean) => void
  onSave: () => Promise<boolean>
  onReviewPending?: () => void
  onCompare?: (target?: CompareTarget) => void
  onRestoreRevision?: (revisionId: string) => void | Promise<void>
  onOpenPage?: (slug: string) => void
  onOpenSource?: (sourceId: string) => void
}

export function WikiPage({
  page,
  revisions,
  draft,
  conflict,
  people,
  currentUser,
  canUpdate,
  isDirty,
  onDraftChange,
  onConflictChange,
  onSave,
  onReviewPending,
  onCompare,
  onRestoreRevision,
  onOpenPage,
  onOpenSource,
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
        conflict={conflict}
        people={people}
        currentUser={currentUser}
        canUpdate={canUpdate}
        isDirty={isDirty}
        onDraftChange={onDraftChange}
        onConflictChange={onConflictChange}
        onSave={onSave}
        onReviewPending={onReviewPending}
        onCompare={onCompare}
        onRestoreRevision={onRestoreRevision}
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
