"use client"

import { ClockIcon, PencilIcon } from "lucide-react"
import { useId, useState, type FormEvent, type ReactNode } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"
import type { CompareTarget } from "./compare/compare-model"
import type { WikiPageRecord, WikiPerson, WikiRevisionRecord } from "./schema"
import type { WikiDraft } from "./use-wiki-page"
import { WikiHistory } from "./wiki-history"
import { useWikiLabels } from "./wiki-labels"

type WikiEditorProps = {
  page: WikiPageRecord
  revisions: WikiRevisionRecord[]
  draft: WikiDraft
  reason: string
  conflict: boolean
  people: WikiPerson[]
  currentUser: WikiPerson
  canUpdate: boolean
  editing: boolean
  onDraftChange: (patch: Partial<WikiDraft>) => void
  onReasonChange: (value: string) => void
  onConflictChange: (value: boolean) => void
  onSave: () => Promise<boolean>
  onStartEditing: () => void
  onCancelEditing?: () => void
  onReviewPending?: () => void
  onCompare?: (target?: CompareTarget) => void
  onRestoreRevision?: (revisionId: string) => void | Promise<void>
  renderBody?: (body: string) => ReactNode
}

export function WikiEditor({
  page,
  revisions,
  draft,
  reason,
  conflict,
  people,
  currentUser,
  canUpdate,
  editing,
  onDraftChange,
  onReasonChange,
  onConflictChange,
  onSave,
  onStartEditing,
  onCancelEditing,
  onReviewPending,
  onCompare,
  onRestoreRevision,
  renderBody,
}: WikiEditorProps) {
  const labels = useWikiLabels()
  const conflictId = useId()
  const avoidSectionId = useId()
  const [saving, setSaving] = useState(false)
  const avoidTerms = page.avoidTerms ?? []
  const canSave =
    canUpdate &&
    !saving &&
    draft.title.trim().length > 0 &&
    draft.summary.trim().length > 0 &&
    draft.body.trim().length > 0 &&
    reason.trim().length > 0

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSave) {
      return
    }
    setSaving(true)
    try {
      await onSave()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="flex flex-col gap-2">
        {page.hasPending ? (
          <Alert>
            <ClockIcon />
            <AlertTitle>{labels.page.pendingTitle}</AlertTitle>
            <AlertDescription>
              <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
                <span>{labels.page.pendingDescription}</span>
                {onReviewPending ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onReviewPending}
                  >
                    {labels.page.pendingReview}
                  </Button>
                ) : null}
              </div>
            </AlertDescription>
          </Alert>
        ) : null}

        {editing ? (
          <>
            <Input
              name="title"
              aria-label={labels.page.titleAria}
              placeholder={labels.page.titlePlaceholder}
              autoComplete="off"
              value={draft.title}
              readOnly={!canUpdate}
              onChange={(event) => onDraftChange({ title: event.target.value })}
              className="h-auto border-0 bg-transparent px-0 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-2xl dark:bg-transparent"
            />
            <Textarea
              name="summary"
              aria-label={labels.page.summaryAria}
              placeholder={labels.page.summaryPlaceholder}
              autoComplete="off"
              rows={1}
              value={draft.summary}
              readOnly={!canUpdate}
              onChange={(event) =>
                onDraftChange({ summary: event.target.value })
              }
              className="min-h-0 border-0 bg-transparent px-0 py-0 text-base text-muted-foreground shadow-none focus-visible:ring-0 md:text-base dark:bg-transparent"
            />

            <div className="flex flex-col gap-1">
              <MarkdownEditor
                value={draft.body}
                ariaLabel={labels.page.bodyAria}
                placeholder={labels.page.bodyPlaceholder}
                minHeightClassName="min-h-40"
                editable={canUpdate}
                onChange={(value) => onDraftChange({ body: value })}
              />
              <p className="text-xs text-muted-foreground">
                {labels.page.bodyHint}
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <h2 className="min-w-0 text-2xl font-semibold tracking-tight">
                {page.title}
              </h2>
              {canUpdate ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onStartEditing}
                >
                  <PencilIcon />
                  {labels.page.editPage}
                </Button>
              ) : null}
            </div>
            <p className="text-base text-muted-foreground">{page.summary}</p>
            <div className="min-h-40">
              {renderBody ? (
                renderBody(page.body)
              ) : (
                <MarkdownEditor
                  value={page.body}
                  ariaLabel={labels.page.bodyAria}
                  minHeightClassName="min-h-40"
                  editable={false}
                />
              )}
            </div>
          </div>
        )}

        {page.type === "glossary" && avoidTerms.length > 0 ? (
          <section
            aria-labelledby={avoidSectionId}
            className="flex flex-col gap-2"
          >
            <h2 id={avoidSectionId} className="text-sm font-semibold">
              {labels.page.termsToAvoid}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {avoidTerms.map((term) => (
                <Badge key={term} variant="secondary">
                  {term}
                </Badge>
              ))}
            </div>
          </section>
        ) : null}

        {editing && canUpdate ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-xl border border-border bg-muted/40 p-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Input
                aria-label={labels.page.reasonAria}
                placeholder={labels.page.reasonPlaceholder}
                value={reason}
                onChange={(event) => onReasonChange(event.target.value)}
                className="min-w-40 flex-1"
              />
              {onCancelEditing ? (
                <Button
                  type="button"
                  variant="outline"
                  disabled={saving}
                  onClick={onCancelEditing}
                >
                  {labels.page.cancelEdit}
                </Button>
              ) : null}
              <Button type="submit" disabled={!canSave}>
                {labels.page.savePage}
              </Button>
            </div>
            <label
              htmlFor={conflictId}
              className="flex w-fit items-center gap-2 text-sm text-muted-foreground"
            >
              <Checkbox
                id={conflictId}
                checked={conflict}
                onCheckedChange={(checked) =>
                  onConflictChange(checked === true)
                }
              />
              {labels.page.conflictLabel}
            </label>
            <p className="text-xs text-muted-foreground">
              {labels.page.conflictHint}
            </p>
          </form>
        ) : null}
      </div>

      <Separator />

      <WikiHistory
        revisions={revisions}
        people={people}
        currentUser={currentUser}
        canUpdate={canUpdate}
        onCompare={onCompare}
        onRestoreRevision={onRestoreRevision}
      />
    </div>
  )
}
