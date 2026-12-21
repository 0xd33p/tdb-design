"use client"

import {
  CircleCheckIcon,
  CircleXIcon,
  ClockIcon,
  GitCompareArrowsIcon,
  RotateCcwIcon,
} from "lucide-react"
import { useId, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CREATED_BASE_ID, type CompareTarget } from "./compare/compare-model"
import type { WikiPerson, WikiRevisionRecord } from "./schema"
import { WikiRevisionStatusBadge } from "./wiki-badges"
import { formatWikiLabel, useWikiLabels } from "./wiki-labels"
import { findWikiPerson } from "./wiki-people"
import { wikiRevisionLabel } from "./wiki-revision"

type WikiHistoryProps = {
  revisions: WikiRevisionRecord[]
  people: WikiPerson[]
  currentUser: WikiPerson
  canUpdate: boolean
  onCompare?: (target?: CompareTarget) => void
  onRestoreRevision?: (revisionId: string) => void | Promise<void>
}

export function WikiHistory({
  revisions,
  people,
  currentUser,
  canUpdate,
  onCompare,
  onRestoreRevision,
}: WikiHistoryProps) {
  const labels = useWikiLabels()
  const headingId = useId()
  const [restoringId, setRestoringId] = useState<string | null>(null)
  const applied = revisions
    .filter((revision) => revision.status === "applied")
    .sort((left, right) => (right.number ?? 0) - (left.number ?? 0))

  function compareBaseId(revision: WikiRevisionRecord) {
    if (revision.status !== "applied" || revision.number === undefined) {
      return applied[0]?.id ?? CREATED_BASE_ID
    }
    const index = applied.findIndex((item) => item.id === revision.id)
    return applied[index + 1]?.id ?? CREATED_BASE_ID
  }

  async function restore(revisionId: string) {
    if (!onRestoreRevision || restoringId) {
      return
    }
    setRestoringId(revisionId)
    try {
      await onRestoreRevision(revisionId)
    } finally {
      setRestoringId(null)
    }
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={headingId} className="text-base font-semibold">
          {labels.history.heading}
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {revisions.length === 1
              ? labels.history.revisionCountOne
              : formatWikiLabel(labels.history.revisionCountMany, {
                  count: revisions.length,
                })}
          </span>
          <Button
            type="button"
            variant="outline"
            disabled={revisions.length === 0}
            onClick={() => onCompare?.()}
          >
            <GitCompareArrowsIcon />
            {labels.history.compare}
          </Button>
        </div>
      </div>
      {revisions.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {labels.history.noRevisions}
        </p>
      ) : (
        <ol className="flex flex-col" data-testid="wiki-revisions">
          {revisions.map((revision, index) => {
            const author = findWikiPerson(
              people,
              currentUser,
              revision.author,
              labels.common.someone,
            )
            const statusIcon =
              revision.status === "applied" ? (
                <CircleCheckIcon className="size-4 text-success" />
              ) : revision.status === "pending" ? (
                <ClockIcon className="size-4 text-warning" />
              ) : (
                <CircleXIcon className="size-4 text-destructive" />
              )
            const revisionLabel = wikiRevisionLabel(revision, labels)
            return (
              <li key={revision.id} className="flex gap-3">
                <div className="flex shrink-0 flex-col items-center">
                  <span className="flex size-5 items-center justify-center">
                    {statusIcon}
                  </span>
                  {index < revisions.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="w-px flex-1 bg-border"
                    />
                  ) : null}
                </div>
                <div
                  className={cn(
                    "flex min-w-0 flex-1 flex-col gap-1",
                    index < revisions.length - 1 && "pb-4",
                  )}
                >
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {author.name}
                    </span>{" "}
                    ·{" "}
                    <span className="font-medium text-foreground">
                      {revisionLabel}
                    </span>{" "}
                    · <span>{revision.createdAt}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <WikiRevisionStatusBadge status={revision.status} />
                    {revision.conflict ? (
                      <Badge variant="outline">{labels.common.conflict}</Badge>
                    ) : null}
                    <Button
                      type="button"
                      variant="ghost"
                      className="ml-auto"
                      aria-label={formatWikiLabel(labels.history.changesIn, {
                        revision: revisionLabel,
                      })}
                      onClick={() =>
                        onCompare?.({
                          baseId: compareBaseId(revision),
                          headId: revision.id,
                        })
                      }
                    >
                      <GitCompareArrowsIcon />
                      {labels.history.changesButton}
                    </Button>
                    {onRestoreRevision &&
                    canUpdate &&
                    revision.status === "applied" ? (
                      <Button
                        type="button"
                        variant="outline"
                        aria-label={formatWikiLabel(
                          labels.history.restoreAria,
                          { date: revision.createdAt },
                        )}
                        disabled={restoringId !== null}
                        onClick={() => restore(revision.id)}
                      >
                        <RotateCcwIcon />
                        {labels.history.restore}
                      </Button>
                    ) : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
