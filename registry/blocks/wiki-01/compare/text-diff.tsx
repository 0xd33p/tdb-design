"use client"

import { diffInline, type DiffViewMode, type InlinePart } from "./diff"
import { DiffLine, EmptyCell, InlineParts } from "./diff-parts"

function TextLine({
  kind,
  parts,
}: {
  kind: "added" | "removed"
  parts: InlinePart[]
}) {
  return (
    <DiffLine kind={kind}>
      <p className="min-w-0 whitespace-pre-wrap break-words">
        <InlineParts
          parts={parts}
          side={kind === "removed" ? "before" : "after"}
        />
      </p>
    </DiffLine>
  )
}

export function TextDiff({
  before,
  after,
  mode,
}: {
  before: string
  after: string
  mode: DiffViewMode
}) {
  const inline = diffInline(before, after)

  if (mode === "split") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-border">
        {before ? (
          <TextLine kind="removed" parts={inline.before} />
        ) : (
          <EmptyCell />
        )}
        {after ? <TextLine kind="added" parts={inline.after} /> : <EmptyCell />}
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {before ? <TextLine kind="removed" parts={inline.before} /> : null}
      {after ? <TextLine kind="added" parts={inline.after} /> : null}
    </div>
  )
}
