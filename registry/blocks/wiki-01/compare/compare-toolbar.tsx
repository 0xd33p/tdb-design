"use client"

import { ArrowLeftRightIcon } from "lucide-react"
import { useId } from "react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"
import type { WikiPerson, WikiRevisionRecord } from "../schema"
import type { WikiLabels } from "../wiki-labels"
import { formatWikiLabel, useWikiLabels } from "../wiki-labels"
import { findWikiPerson } from "../wiki-people"
import { wikiRevisionLabel } from "../wiki-version"
import { CREATED_BASE_ID } from "./compare-model"
import type { DiffViewMode } from "./diff"

function revisionOptionLabel(
  revision: WikiRevisionRecord,
  labels: WikiLabels,
  people: WikiPerson[],
  currentUser: WikiPerson,
  fallbackName: string,
) {
  const author = findWikiPerson(people, currentUser, revision.author, fallbackName)
  return `${wikiRevisionLabel(revision, labels)} · ${revision.createdAt} · ${author.name}`
}

function RevisionOptionContent({
  revision,
  labels,
  people,
  currentUser,
  fallbackName,
}: {
  revision: WikiRevisionRecord
  labels: WikiLabels
  people: WikiPerson[]
  currentUser: WikiPerson
  fallbackName: string
}) {
  const author = findWikiPerson(people, currentUser, revision.author, fallbackName)
  return (
    <span className="flex min-w-0 flex-col gap-0.5 whitespace-normal">
      <span className="text-foreground">
        {wikiRevisionLabel(revision, labels)} · {author.name}
      </span>
      <span className="text-muted-foreground">{revision.createdAt}</span>
    </span>
  )
}

type CompareToolbarProps = {
  revisions: WikiRevisionRecord[]
  baseId: string
  headId: string
  mode: DiffViewMode
  people: WikiPerson[]
  currentUser: WikiPerson
  changedCount: number
  additions: number
  removals: number
  onBaseChange: (id: string) => void
  onHeadChange: (id: string) => void
  onSwap: () => void
  onModeChange: (mode: DiffViewMode) => void
}

export function CompareToolbar({
  revisions,
  baseId,
  headId,
  mode,
  people,
  currentUser,
  changedCount,
  additions,
  removals,
  onBaseChange,
  onHeadChange,
  onSwap,
  onModeChange,
}: CompareToolbarProps) {
  const labels = useWikiLabels()
  const baseFieldId = useId()
  const headFieldId = useId()
  const baseItems: Record<string, string> = {
    [CREATED_BASE_ID]: labels.compare.createdVersion,
    ...Object.fromEntries(
      revisions.map((revision) => [
        revision.id,
        revisionOptionLabel(
          revision,
          labels,
          people,
          currentUser,
          labels.common.someone,
        ),
      ]),
    ),
  }
  const headItems: Record<string, string> = Object.fromEntries(
    revisions.map((revision) => [
      revision.id,
      revisionOptionLabel(
        revision,
        labels,
        people,
        currentUser,
        labels.common.someone,
      ),
    ]),
  )
  const changedSummary =
    changedCount === 0
      ? labels.compare.noSectionsChanged
      : changedCount === 1
        ? labels.compare.sectionsChangedOne
        : formatWikiLabel(labels.compare.sectionsChangedMany, {
            count: changedCount,
          })

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-end">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label
            htmlFor={baseFieldId}
            className="text-xs font-medium text-muted-foreground"
          >
            {labels.compare.base}
          </label>
          <Select
            items={baseItems}
            value={baseId}
            onValueChange={(value) => {
              if (value) {
                onBaseChange(value)
              }
            }}
          >
            <SelectTrigger id={baseFieldId} className="w-full">
              <SelectValue>
                {(value) => (
                  <span className="min-w-0 flex-1 truncate">
                    {baseItems[String(value)]}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value={CREATED_BASE_ID}>
                  {baseItems[CREATED_BASE_ID]}
                </SelectItem>
                {revisions.map((revision) => (
                  <SelectItem key={revision.id} value={revision.id}>
                    <RevisionOptionContent
                      revision={revision}
                      labels={labels}
                      people={people}
                      currentUser={currentUser}
                      fallbackName={labels.common.someone}
                    />
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full md:w-auto"
          disabled={baseId === CREATED_BASE_ID}
          onClick={onSwap}
        >
          <ArrowLeftRightIcon />
          {labels.compare.swap}
        </Button>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label
            htmlFor={headFieldId}
            className="text-xs font-medium text-muted-foreground"
          >
            {labels.compare.compare}
          </label>
          <Select
            items={headItems}
            value={headId}
            onValueChange={(value) => {
              if (value) {
                onHeadChange(value)
              }
            }}
          >
            <SelectTrigger id={headFieldId} className="w-full">
              <SelectValue>
                {(value) => (
                  <span className="min-w-0 flex-1 truncate">
                    {headItems[String(value)]}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {revisions.map((revision) => (
                  <SelectItem key={revision.id} value={revision.id}>
                    <RevisionOptionContent
                      revision={revision}
                      labels={labels}
                      people={people}
                      currentUser={currentUser}
                      fallbackName={labels.common.someone}
                    />
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="hidden md:block">
          <ToggleGroup
            aria-label={labels.compare.diffView}
            variant="outline"
            value={[mode]}
            onValueChange={(values) => {
              const next = values[0]
              if (next === "split" || next === "unified") {
                onModeChange(next)
              }
            }}
          >
            <ToggleGroupItem value="split">
              {labels.compare.split}
            </ToggleGroupItem>
            <ToggleGroupItem value="unified">
              {labels.compare.unified}
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          <span className="font-medium text-foreground">{changedSummary}</span>
          {changedCount > 0 ? (
            <>
              <span aria-hidden="true"> · </span>
              <span
                className="rounded-sm bg-success/15 px-1 font-mono text-foreground"
                aria-label={formatWikiLabel(labels.compare.additionsCount, {
                  count: additions,
                })}
              >
                +{additions}
              </span>{" "}
              <span
                className="rounded-sm bg-destructive/15 px-1 font-mono text-foreground"
                aria-label={formatWikiLabel(labels.compare.removalsCount, {
                  count: removals,
                })}
              >
                −{removals}
              </span>
            </>
          ) : null}
        </p>
      </div>
    </div>
  )
}
