"use client"

import { ClockIcon } from "lucide-react"
import { useId, type FormEvent } from "react"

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

type WikiEditorProps = {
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

export function WikiEditor({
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
}: WikiEditorProps) {
  const conflictId = useId()
  const avoidSectionId = useId()
  const avoidTerms = page.avoidTerms ?? []
  const canSave =
    canUpdate &&
    draft.title.trim().length > 0 &&
    draft.summary.trim().length > 0 &&
    draft.body.trim().length > 0 &&
    reason.trim().length > 0

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave()
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="flex flex-col gap-2">
        {page.hasPending ? (
          <Alert>
            <ClockIcon />
            <AlertTitle>A change to this page is waiting for review</AlertTitle>
            <AlertDescription>
              <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
                <span>The content below is the approved version.</span>
                {onReviewPending ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onReviewPending}
                  >
                    Review
                  </Button>
                ) : null}
              </div>
            </AlertDescription>
          </Alert>
        ) : null}

        <Input
          name="title"
          aria-label="Wiki page title"
          placeholder="Page title"
          autoComplete="off"
          value={draft.title}
          readOnly={!canUpdate}
          onChange={(event) => onDraftChange({ title: event.target.value })}
          className="h-auto border-0 bg-transparent px-0 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-2xl dark:bg-transparent"
        />
        <Textarea
          name="summary"
          aria-label="Page summary"
          placeholder="One line that describes the page"
          autoComplete="off"
          rows={1}
          value={draft.summary}
          readOnly={!canUpdate}
          onChange={(event) => onDraftChange({ summary: event.target.value })}
          className="min-h-0 border-0 bg-transparent px-0 py-0 text-base text-muted-foreground shadow-none focus-visible:ring-0 md:text-base dark:bg-transparent"
        />

        <div className="flex flex-col gap-1">
          <MarkdownEditor
            value={draft.body}
            ariaLabel="Wiki page body"
            placeholder="Write the page, or type / for commands..."
            minHeightClassName="min-h-40"
            editable={canUpdate}
            onChange={(value) => onDraftChange({ body: value })}
          />
          <p className="text-xs text-muted-foreground">
            {
              "Link another page with [[slug]] and cite a source with [^src:<id>]."
            }
          </p>
        </div>

        {page.type === "glossary" && avoidTerms.length > 0 ? (
          <section
            aria-labelledby={avoidSectionId}
            className="flex flex-col gap-2"
          >
            <h2 id={avoidSectionId} className="text-sm font-semibold">
              Terms to avoid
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

        {canUpdate ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-xl border border-border bg-muted/40 p-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Input
                aria-label="Revision reason"
                placeholder="Why does this page change?"
                value={reason}
                onChange={(event) => onReasonChange(event.target.value)}
                className="min-w-40 flex-1"
              />
              <Button type="submit" disabled={!canSave}>
                Save page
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
              Mark as a conflict
            </label>
            <p className="text-xs text-muted-foreground">
              Every save adds a revision. A conflict waits for a reviewer
              instead of changing the page.
            </p>
          </form>
        ) : null}
      </div>

      <Separator />

      <WikiHistory
        revisions={revisions}
        people={people}
        currentUser={currentUser}
        onCompare={onCompare}
      />
    </div>
  )
}
