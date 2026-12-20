import {
  parseWikiBody,
  type WikiBlock,
} from "./markdown-body"
import { diffSequences, type ChangeKind } from "./sequence"

export type { WikiBlock, WikiBlockKind } from "./markdown-body"
export type { ChangeKind } from "./sequence"

export type DiffViewMode = "split" | "unified"

export type InlinePart = {
  kind: ChangeKind
  text: string
}

export type InlineDiff = {
  before: InlinePart[]
  after: InlinePart[]
}

export type BlockRow =
  | { kind: "same"; before: WikiBlock; after: WikiBlock }
  | { kind: "removed"; before: WikiBlock }
  | { kind: "added"; after: WikiBlock }
  | { kind: "modified"; before: WikiBlock; after: WikiBlock; inline: InlineDiff }

function mergeParts(parts: InlinePart[]): InlinePart[] {
  const merged: InlinePart[] = []
  for (const part of parts) {
    if (!part.text) {
      continue
    }
    const last = merged[merged.length - 1]
    if (last?.kind === part.kind) {
      last.text += part.text
    } else {
      merged.push({ ...part })
    }
  }
  return merged
}

function tokenize(value: string) {
  return value.match(/\s+|[^\s]+/g) ?? []
}

export function diffInline(before: string, after: string): InlineDiff {
  const ops = diffSequences(tokenize(before), tokenize(after), (token) => token)
  return {
    before: mergeParts(
      ops
        .filter((op) => op.kind !== "added")
        .map((op) => ({ kind: op.kind, text: op.value })),
    ),
    after: mergeParts(
      ops
        .filter((op) => op.kind !== "removed")
        .map((op) => ({ kind: op.kind, text: op.value })),
    ),
  }
}

function blockKey(block: WikiBlock) {
  if (block.kind === "heading") {
    return `${block.kind}:${block.level ?? 1}:${block.text}`
  }
  return `${block.kind}:${block.text}`
}

export function diffWikiBody(before: string, after: string): BlockRow[] {
  const beforeBlocks = parseWikiBody(before)
  const afterBlocks = parseWikiBody(after)
  const ops = diffSequences(beforeBlocks, afterBlocks, blockKey)
  const rows: BlockRow[] = []
  let pendingRemoved: WikiBlock[] = []
  let pendingAdded: WikiBlock[] = []

  function flushChanges() {
    const count = Math.max(pendingRemoved.length, pendingAdded.length)
    for (let index = 0; index < count; index += 1) {
      const removed = pendingRemoved[index]
      const added = pendingAdded[index]
      if (removed && added) {
        rows.push({
          kind: "modified",
          before: removed,
          after: added,
          inline: diffInline(removed.text, added.text),
        })
      } else if (removed) {
        rows.push({ kind: "removed", before: removed })
      } else if (added) {
        rows.push({ kind: "added", after: added })
      }
    }
    pendingRemoved = []
    pendingAdded = []
  }

  for (const op of ops) {
    if (op.kind === "same") {
      flushChanges()
      rows.push({ kind: "same", before: op.value, after: op.value })
    } else if (op.kind === "removed") {
      pendingRemoved.push(op.value)
    } else {
      pendingAdded.push(op.value)
    }
  }
  flushChanges()

  return rows
}

export function blockRowStats(rows: BlockRow[]) {
  let additions = 0
  let removals = 0
  for (const row of rows) {
    if (row.kind === "added" || row.kind === "modified") {
      additions += 1
    }
    if (row.kind === "removed" || row.kind === "modified") {
      removals += 1
    }
  }
  return { additions, removals }
}

export function blockText(row: BlockRow, side: "before" | "after") {
  if (side === "before") {
    return row.kind === "added" ? undefined : row.before
  }
  return row.kind === "removed" ? undefined : row.after
}

export function visibleBlockRowIndexes(rows: BlockRow[], context = 2) {
  const visible = new Set<number>()

  rows.forEach((row, index) => {
    if (row.kind === "same") {
      return
    }
    const start = Math.max(0, index - context)
    const end = Math.min(rows.length - 1, index + context)
    for (let cursor = start; cursor <= end; cursor += 1) {
      visible.add(cursor)
    }
    for (let cursor = index; cursor >= 0; cursor -= 1) {
      const candidate = rows[cursor]
      const block = blockText(candidate, "before") ?? blockText(candidate, "after")
      if (block?.kind === "heading") {
        visible.add(cursor)
        break
      }
    }
  })

  return visible
}
