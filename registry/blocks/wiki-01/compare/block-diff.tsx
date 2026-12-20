"use client"

import { ChevronDownIcon } from "lucide-react"
import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { formatWikiLabel, useWikiLabels } from "../wiki-labels"
import {
  visibleBlockRowIndexes,
  type BlockRow,
  type DiffViewMode,
} from "./diff"
import { DiffCell, EmptyCell } from "./diff-parts"

function UnchangedGap({
  indexes,
  renderRow,
}: {
  indexes: number[]
  renderRow: (index: number) => ReactNode
}) {
  const labels = useWikiLabels()
  const [open, setOpen] = useState(false)
  const template = open
    ? indexes.length === 1
      ? labels.compare.hideUnchangedOne
      : labels.compare.hideUnchangedMany
    : indexes.length === 1
      ? labels.compare.showUnchangedOne
      : labels.compare.showUnchangedMany

  return (
    <div className="flex flex-col">
      {open ? indexes.map((index) => renderRow(index)) : null}
      <Button
        type="button"
        variant="ghost"
        className="w-full justify-center rounded-none text-muted-foreground"
        onClick={() => setOpen((current) => !current)}
      >
        <ChevronDownIcon
          className={cn("transition-transform", open && "rotate-180")}
        />
        {formatWikiLabel(template, { count: indexes.length })}
      </Button>
    </div>
  )
}

function rowSegments(rows: BlockRow[]) {
  const visible = visibleBlockRowIndexes(rows)
  const segments: Array<{ hidden: boolean; indexes: number[] }> = []
  let cursor = 0
  while (cursor < rows.length) {
    const hidden = !visible.has(cursor)
    let end = cursor
    while (end < rows.length) {
      const endHidden = !visible.has(end)
      if (endHidden !== hidden) {
        break
      }
      end += 1
    }
    segments.push({
      hidden,
      indexes: Array.from(
        { length: end - cursor },
        (_, offset) => cursor + offset,
      ),
    })
    cursor = end
  }
  return segments
}

export function BlockDiff({
  rows,
  mode,
}: {
  rows: BlockRow[]
  mode: DiffViewMode
}) {
  function renderRow(index: number) {
    const row = rows[index]

    if (mode === "unified") {
      return (
        <div key={index} className="flex flex-col">
          {row.kind === "same" ? (
            <DiffCell block={row.after} kind="same" side="after" />
          ) : null}
          {row.kind === "removed" ? (
            <DiffCell block={row.before} kind="removed" side="before" />
          ) : null}
          {row.kind === "added" ? (
            <DiffCell block={row.after} kind="added" side="after" />
          ) : null}
          {row.kind === "modified" ? (
            <>
              <DiffCell
                block={row.before}
                kind="removed"
                parts={row.inline.before}
                side="before"
              />
              <DiffCell
                block={row.after}
                kind="added"
                parts={row.inline.after}
                side="after"
              />
            </>
          ) : null}
        </div>
      )
    }

    return (
      <div
        key={index}
        className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-border"
      >
        {row.kind === "same" ? (
          <>
            <DiffCell block={row.before} kind="same" side="before" />
            <DiffCell block={row.after} kind="same" side="after" />
          </>
        ) : null}
        {row.kind === "removed" ? (
          <>
            <DiffCell block={row.before} kind="removed" side="before" />
            <EmptyCell />
          </>
        ) : null}
        {row.kind === "added" ? (
          <>
            <EmptyCell />
            <DiffCell block={row.after} kind="added" side="after" />
          </>
        ) : null}
        {row.kind === "modified" ? (
          <>
            <DiffCell
              block={row.before}
              kind="removed"
              parts={row.inline.before}
              side="before"
            />
            <DiffCell
              block={row.after}
              kind="added"
              parts={row.inline.after}
              side="after"
            />
          </>
        ) : null}
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {rowSegments(rows).map((segment) =>
        segment.hidden ? (
          <UnchangedGap
            key={`gap-${segment.indexes[0]}`}
            indexes={segment.indexes}
            renderRow={renderRow}
          />
        ) : (
          segment.indexes.map((index) => renderRow(index))
        ),
      )}
    </div>
  )
}
