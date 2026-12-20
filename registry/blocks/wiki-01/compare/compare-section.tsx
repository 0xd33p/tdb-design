"use client"

import { ArrowRightIcon, ChevronDownIcon } from "lucide-react"
import { useId } from "react"

import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import type { WikiPageType, WikiScope } from "../schema"
import {
  WikiScopeBadge,
  WikiTypeBadge,
} from "../wiki-badges"
import { formatWikiLabel, useWikiLabels } from "../wiki-labels"
import { BlockDiff } from "./block-diff"
import type { CompareSection, PropertyRow } from "./compare-model"
import type { DiffViewMode } from "./diff"
import { TextDiff } from "./text-diff"

function ChangeCounts({
  additions,
  removals,
}: {
  additions: number
  removals: number
}) {
  const labels = useWikiLabels()
  return (
    <span
      className="flex shrink-0 items-center gap-1.5 font-mono text-xs"
      aria-label={formatWikiLabel(labels.compare.changeCountsAria, {
        additions,
        removals,
      })}
    >
      {additions > 0 ? (
        <span className="rounded-sm bg-success/15 px-1 text-foreground">
          +{additions}
        </span>
      ) : null}
      {removals > 0 ? (
        <span className="rounded-sm bg-destructive/15 px-1 text-foreground">
          −{removals}
        </span>
      ) : null}
    </span>
  )
}

function PropertyBadge({
  property,
  value,
}: {
  property: PropertyRow["key"]
  value: WikiPageType | WikiScope
}) {
  if (property === "type") {
    return <WikiTypeBadge type={value as WikiPageType} />
  }
  return <WikiScopeBadge scope={value as WikiScope} />
}

function PropertyChanges({ rows }: { rows: PropertyRow[] }) {
  const labels = useWikiLabels()
  return (
    <dl className="flex flex-col divide-y divide-border">
      {rows.map((row) => (
        <div
          key={row.key}
          className="grid gap-1 px-3 py-2 md:grid-cols-[7rem_minmax(0,1fr)] md:items-center"
        >
          <dt className="text-xs font-medium text-muted-foreground">
            {row.label}
          </dt>
          <dd className="flex flex-wrap items-center gap-1.5 text-sm">
            {row.before !== undefined ? (
              <>
                <span className="inline-flex items-center gap-1 rounded-md bg-destructive/10 px-1 py-0.5">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-foreground"
                  >
                    −
                  </span>
                  <span className="sr-only">
                    {labels.compare.removedPrefix}
                  </span>
                  <PropertyBadge property={row.key} value={row.before} />
                </span>
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-3 text-muted-foreground"
                />
              </>
            ) : null}
            <span className="inline-flex items-center gap-1 rounded-md bg-success/10 px-1 py-0.5">
              <span
                aria-hidden="true"
                className="font-mono text-xs text-foreground"
              >
                +
              </span>
              <span className="sr-only">{labels.compare.addedPrefix}</span>
              <PropertyBadge property={row.key} value={row.after} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function TermChip({
  kind,
  term,
}: {
  kind: "added" | "removed"
  term: string
}) {
  const labels = useWikiLabels()
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1 py-0.5",
        kind === "removed" ? "bg-destructive/10" : "bg-success/10",
      )}
    >
      <span aria-hidden="true" className="font-mono text-xs text-foreground">
        {kind === "removed" ? "−" : "+"}
      </span>
      <span className="sr-only">
        {kind === "removed"
          ? labels.compare.removedPrefix
          : labels.compare.addedPrefix}
      </span>
      <Badge variant="secondary">{term}</Badge>
    </span>
  )
}

function TermChanges({
  added,
  removed,
}: {
  added: string[]
  removed: string[]
}) {
  return (
    <div className="flex flex-wrap gap-1.5 px-3 py-2">
      {removed.map((term) => (
        <TermChip key={`removed-${term}`} kind="removed" term={term} />
      ))}
      {added.map((term) => (
        <TermChip key={`added-${term}`} kind="added" term={term} />
      ))}
    </div>
  )
}

function SectionContent({
  section,
  mode,
}: {
  section: CompareSection
  mode: DiffViewMode
}) {
  if (section.kind === "text") {
    return (
      <TextDiff before={section.before} after={section.after} mode={mode} />
    )
  }
  if (section.kind === "body") {
    return <BlockDiff rows={section.rows} mode={mode} />
  }
  if (section.kind === "properties") {
    return <PropertyChanges rows={section.rows} />
  }
  return <TermChanges added={section.added} removed={section.removed} />
}

export function CompareSectionCard({
  section,
  mode,
}: {
  section: CompareSection
  mode: DiffViewMode
}) {
  const labels = useWikiLabels()
  const headingId = useId()

  return (
    <section
      id={`compare-${section.id}`}
      aria-labelledby={headingId}
      className="scroll-mt-24"
    >
      <Collapsible
        defaultOpen
        className="group/section rounded-xl border border-border bg-background"
      >
        <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/30">
          <ChevronDownIcon className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-[open]/section:rotate-180" />
          <span id={headingId} className="text-sm font-semibold">
            {section.label}
          </span>
          <Badge variant="outline">
            {section.status === "added"
              ? labels.compare.added
              : section.status === "modified"
                ? labels.compare.modified
                : labels.compare.removed}
          </Badge>
          <span className="ml-auto">
            <ChangeCounts
              additions={section.additions}
              removals={section.removals}
            />
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="border-t border-border">
            <SectionContent section={section} mode={mode} />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </section>
  )
}
