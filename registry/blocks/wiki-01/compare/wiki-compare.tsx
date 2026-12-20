"use client"

import {
  ArrowLeftIcon,
  CircleCheckIcon,
  ClockIcon,
} from "lucide-react"
import { useState } from "react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type {
  WikiPageRecord,
  WikiPerson,
  WikiRevisionRecord,
} from "../schema"
import { formatWikiLabel, useWikiLabels } from "../wiki-labels"
import {
  buildCompareModel,
  CREATED_BASE_ID,
  defaultComparePair,
  type CompareSection,
} from "./compare-model"
import { CompareSectionCard } from "./compare-section"
import { CompareToolbar } from "./compare-toolbar"
import type { DiffViewMode } from "./diff"

type WikiCompareProps = {
  page: WikiPageRecord
  revisions: WikiRevisionRecord[]
  people: WikiPerson[]
  currentUser: WikiPerson
  initialBaseId?: string
  initialHeadId?: string
  onBack?: () => void
  onReviewPending?: (revisionId?: string) => void
}

function initialMode(): DiffViewMode {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 768px)").matches
  ) {
    return "split"
  }
  return "unified"
}

function scrollToSection(section: CompareSection) {
  document
    .getElementById(`compare-${section.id}`)
    ?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function WikiCompare({
  page,
  revisions,
  people,
  currentUser,
  initialBaseId,
  initialHeadId,
  onBack,
  onReviewPending,
}: WikiCompareProps) {
  const labels = useWikiLabels()
  const defaults = defaultComparePair(revisions)
  const [baseId, setBaseId] = useState(initialBaseId ?? defaults.baseId)
  const [headId, setHeadId] = useState(initialHeadId ?? defaults.headId)
  const [mode, setMode] = useState<DiffViewMode>(initialMode)

  const baseRevision =
    baseId === CREATED_BASE_ID
      ? null
      : (revisions.find((revision) => revision.id === baseId) ?? null)
  const headRevision =
    revisions.find((revision) => revision.id === headId) ?? null
  const model = headRevision
    ? buildCompareModel(baseRevision, headRevision, labels.compare)
    : null
  const pendingHead = headRevision?.status === "pending"

  function swapRevisions() {
    if (baseId === CREATED_BASE_ID) {
      return
    }
    setBaseId(headId)
    setHeadId(baseId)
  }

  return (
    <div
      data-slot="wiki-compare"
      className="mx-auto flex w-full max-w-5xl flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        {onBack ? (
          <Button
            type="button"
            variant="ghost"
            className="-ml-2 w-fit"
            onClick={onBack}
          >
            <ArrowLeftIcon />
            {labels.compare.backToPage}
          </Button>
        ) : null}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              {labels.compare.heading}
            </h2>
            <p className="text-sm text-muted-foreground">
              {formatWikiLabel(labels.compare.description, {
                title: page.title,
              })}
            </p>
          </div>
          {pendingHead ? (
            <Badge variant="outline">
              {labels.common.waitingForReview}
            </Badge>
          ) : null}
        </div>
      </div>

      {!headRevision || !model ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border px-6 py-10 text-center">
          <h3 className="text-sm font-semibold">
            {labels.compare.noRevisionsTitle}
          </h3>
          <p className="max-w-md text-sm text-muted-foreground">
            {labels.compare.noRevisionsDescription}
          </p>
        </div>
      ) : (
        <>
          {pendingHead ? (
            <Alert>
              <ClockIcon />
              <AlertTitle>{labels.page.pendingTitle}</AlertTitle>
              <AlertDescription>
                <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
                  <span>{labels.compare.pendingDescription}</span>
                  {onReviewPending ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onReviewPending(headRevision.id)}
                    >
                      {labels.compare.reviewChange}
                    </Button>
                  ) : null}
                </div>
              </AlertDescription>
            </Alert>
          ) : null}

          <div className="rounded-xl border border-border bg-background p-3 md:sticky md:top-0 md:z-10 md:shadow-sm">
            <CompareToolbar
              revisions={revisions}
              baseId={baseId}
              headId={headId}
              mode={mode}
              people={people}
              currentUser={currentUser}
              changedCount={model.sections.length}
              additions={model.additions}
              removals={model.removals}
              onBaseChange={setBaseId}
              onHeadChange={setHeadId}
              onSwap={swapRevisions}
              onModeChange={setMode}
            />
          </div>

          {model.sections.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border px-6 py-10 text-center">
              <CircleCheckIcon
                aria-hidden="true"
                className="size-5 text-muted-foreground"
              />
              <h3 className="text-sm font-semibold">
                {labels.compare.noContentChangesTitle}
              </h3>
              <p className="max-w-md text-sm text-muted-foreground">
                {labels.compare.noContentChangesDescription}
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    {labels.compare.changes}
                  </span>
                  {model.sections.map((section) => (
                    <Button
                      key={section.id}
                      type="button"
                      variant="outline"
                      onClick={() => scrollToSection(section)}
                    >
                      {section.label}
                      <span className="flex items-center gap-1 font-mono text-[0.625rem]">
                        {section.additions > 0 ? (
                          <span className="rounded-sm bg-success/15 px-1 text-foreground">
                            +{section.additions}
                          </span>
                        ) : null}
                        {section.removals > 0 ? (
                          <span className="rounded-sm bg-destructive/15 px-1 text-foreground">
                            −{section.removals}
                          </span>
                        ) : null}
                      </span>
                    </Button>
                  ))}
                </div>
                {model.unchangedLabels.length > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    {formatWikiLabel(labels.compare.unchanged, {
                      sections: model.unchangedLabels.join(", "),
                    })}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-4">
                {model.sections.map((section) => (
                  <CompareSectionCard
                    key={section.id}
                    section={section}
                    mode={mode}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
