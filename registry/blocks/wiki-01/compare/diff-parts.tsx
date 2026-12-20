"use client"

"use client"

import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { useWikiLabels } from "../wiki-labels"
import type { InlinePart, WikiBlock } from "./diff"

export type DiffSide = "before" | "after"
export type LineKind = "same" | "removed" | "added"

function lineBackground(kind: LineKind) {
  if (kind === "removed") {
    return "bg-destructive/10"
  }
  if (kind === "added") {
    return "bg-success/10"
  }
  return ""
}

function lineSign(kind: LineKind) {
  if (kind === "removed") {
    return "−"
  }
  if (kind === "added") {
    return "+"
  }
  return " "
}

function lineLabel(
  kind: LineKind,
  labels: ReturnType<typeof useWikiLabels>,
) {
  if (kind === "removed") {
    return labels.compare.removedPrefix
  }
  if (kind === "added") {
    return labels.compare.addedPrefix
  }
  return ""
}

function lineSignClass(kind: LineKind) {
  if (kind === "removed" || kind === "added") {
    return "font-semibold text-foreground"
  }
  return "text-muted-foreground"
}

export function DiffLine({
  kind,
  children,
}: {
  kind: LineKind
  children: ReactNode
}) {
  const labels = useWikiLabels()
  return (
    <div
      className={cn(
        "flex min-w-0 gap-2 px-3 py-1.5 text-sm",
        lineBackground(kind),
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "w-3 shrink-0 select-none text-center font-mono text-xs leading-5",
          lineSignClass(kind),
        )}
      >
        {lineSign(kind)}
      </span>
      <div className="min-w-0 flex-1 leading-5">
        <span className="sr-only">{lineLabel(kind, labels)}</span>
        {children}
      </div>
    </div>
  )
}

export function InlineParts({
  parts,
  side,
}: {
  parts: InlinePart[]
  side: DiffSide
}) {
  return (
    <>
      {parts.map((part, index) =>
        part.kind === "same" ? (
          <span key={index}>{part.text}</span>
        ) : side === "before" ? (
          <del
            key={index}
            className="rounded-sm bg-destructive/25 no-underline"
          >
            {part.text}
          </del>
        ) : (
          <ins
            key={index}
            className="rounded-sm bg-success/25 no-underline"
          >
            {part.text}
          </ins>
        ),
      )}
    </>
  )
}

function BlockContent({
  block,
  parts,
  side,
}: {
  block: WikiBlock
  parts?: InlinePart[]
  side: DiffSide
}) {
  const content = parts ? (
    <InlineParts parts={parts} side={side} />
  ) : (
    <span className="whitespace-pre-wrap break-words">{block.text}</span>
  )

  if (block.kind === "heading") {
    return (
      <p
        className={cn(
          "font-semibold",
          block.level === 1 ? "text-base" : "text-sm",
        )}
      >
        {content}
      </p>
    )
  }
  if (block.kind === "list") {
    return (
      <p className="flex min-w-0 gap-1.5">
        <span aria-hidden="true" className="shrink-0 text-foreground">
          {block.marker}
        </span>
        <span className="min-w-0">{content}</span>
      </p>
    )
  }
  if (block.kind === "quote") {
    return (
      <p className="border-l-2 border-border pl-2 text-foreground">
        {content}
      </p>
    )
  }
  if (block.kind === "code") {
    return (
      <pre className="whitespace-pre-wrap break-words font-mono text-xs">
        {content}
      </pre>
    )
  }
  return <p className="whitespace-pre-wrap break-words">{content}</p>
}

export function DiffCell({
  block,
  kind,
  parts,
  side,
}: {
  block: WikiBlock
  kind: LineKind
  parts?: InlinePart[]
  side: DiffSide
}) {
  return (
    <DiffLine kind={kind}>
      <BlockContent block={block} parts={parts} side={side} />
    </DiffLine>
  )
}

export function EmptyCell() {
  return <div aria-hidden="true" className="hidden bg-muted/20 md:block" />
}
