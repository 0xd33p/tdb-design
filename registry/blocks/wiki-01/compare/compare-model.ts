import type { WikiRevisionRecord } from "../schema"
import { defaultWikiLabels, type WikiLabels } from "../wiki-labels"
import type {
  BodySection,
  CompareModel,
  CompareSection,
  PropertiesSection,
  PropertyRow,
  TermsSection,
  TextSection,
} from "./compare-types"
import { blockRowStats, diffWikiBody } from "./diff"

export type {
  BodySection,
  CompareModel,
  CompareSection,
  CompareStatus,
  CompareTarget,
  PropertiesSection,
  PropertyRow,
  TermsSection,
  TextSection,
} from "./compare-types"

export type CompareSectionLabels = Pick<
  WikiLabels["compare"],
  "title" | "summary" | "body" | "properties" | "termsToAvoid" | "type" | "scope"
>

export const CREATED_BASE_ID = "created"

export function defaultComparePair(revisions: WikiRevisionRecord[]) {
  const pending = revisions.find((revision) => revision.status === "pending")
  const applied = revisions.filter((revision) => revision.status === "applied")

  if (pending) {
    const base =
      applied[0] ?? revisions.find((revision) => revision.id !== pending.id)
    return {
      baseId: base?.id ?? CREATED_BASE_ID,
      headId: pending.id,
    }
  }

  const head = applied[0] ?? revisions[0]
  if (!head) {
    return { baseId: CREATED_BASE_ID, headId: "" }
  }
  const base =
    applied.slice(1)[0] ??
    revisions.find((revision) => revision.id !== head.id)
  return {
    baseId: base?.id ?? CREATED_BASE_ID,
    headId: head.id,
  }
}

function changedText(
  id: string,
  label: string,
  beforeValue: string,
  afterValue: string,
): TextSection | null {
  const before = beforeValue.trim()
  const after = afterValue.trim()
  if (before === after) {
    return null
  }
  return {
    kind: "text",
    id,
    label,
    status: !before ? "added" : !after ? "removed" : "modified",
    additions: after ? 1 : 0,
    removals: before ? 1 : 0,
    before,
    after,
  }
}

function changedBody(
  beforeRevision: WikiRevisionRecord | null,
  headRevision: WikiRevisionRecord,
  label: string,
): BodySection | null {
  const before = beforeRevision?.snapshot.body ?? ""
  const after = headRevision.snapshot.body
  const rows = diffWikiBody(before, after)
  const stats = blockRowStats(rows)
  if (stats.additions === 0 && stats.removals === 0) {
    return null
  }
  return {
    kind: "body",
    id: "body",
    label,
    status: !before.trim() ? "added" : !after.trim() ? "removed" : "modified",
    rows,
    ...stats,
  }
}

function changedProperties(
  beforeRevision: WikiRevisionRecord | null,
  headRevision: WikiRevisionRecord,
  labels: CompareSectionLabels,
): PropertiesSection | null {
  const before = beforeRevision?.snapshot
  const after = headRevision.snapshot
  const candidates: PropertyRow[] = [
    {
      key: "type",
      label: labels.type,
      before: before?.type,
      after: after.type,
    },
    {
      key: "scope",
      label: labels.scope,
      before: before?.scope,
      after: after.scope,
    },
  ]
  const rows = candidates.filter((row) => row.before !== row.after)
  if (rows.length === 0) {
    return null
  }
  const withBefore = rows.filter((row) => row.before !== undefined).length
  return {
    kind: "properties",
    id: "properties",
    label: labels.properties,
    status: withBefore === 0 ? "added" : "modified",
    additions: rows.length,
    removals: withBefore,
    rows,
  }
}

function changedTerms(
  beforeRevision: WikiRevisionRecord | null,
  headRevision: WikiRevisionRecord,
  label: string,
): TermsSection | null {
  const before = beforeRevision?.snapshot.avoidTerms ?? []
  const after = headRevision.snapshot.avoidTerms ?? []
  const added = after.filter((term) => !before.includes(term))
  const removed = before.filter((term) => !after.includes(term))
  if (added.length === 0 && removed.length === 0) {
    return null
  }
  return {
    kind: "terms",
    id: "terms",
    label,
    status:
      before.length === 0
        ? "added"
        : after.length === 0
          ? "removed"
          : "modified",
    additions: added.length,
    removals: removed.length,
    added,
    removed,
  }
}

export function hasTermsSection(
  beforeRevision: WikiRevisionRecord | null,
  headRevision: WikiRevisionRecord,
) {
  return (
    beforeRevision?.snapshot.type === "glossary" ||
    headRevision.snapshot.type === "glossary" ||
    (beforeRevision?.snapshot.avoidTerms?.length ?? 0) > 0 ||
    (headRevision.snapshot.avoidTerms?.length ?? 0) > 0
  )
}

export function buildCompareModel(
  beforeRevision: WikiRevisionRecord | null,
  headRevision: WikiRevisionRecord,
  labels: CompareSectionLabels = defaultWikiLabels.compare,
): CompareModel {
  const candidates: Array<{
    label: string
    section: CompareSection | null
  }> = [
    {
      label: labels.title,
      section: changedText(
        "title",
        labels.title,
        beforeRevision?.snapshot.title ?? "",
        headRevision.snapshot.title,
      ),
    },
    {
      label: labels.summary,
      section: changedText(
        "summary",
        labels.summary,
        beforeRevision?.snapshot.summary ?? "",
        headRevision.snapshot.summary,
      ),
    },
    {
      label: labels.body,
      section: changedBody(beforeRevision, headRevision, labels.body),
    },
    {
      label: labels.properties,
      section: changedProperties(beforeRevision, headRevision, labels),
    },
  ]

  if (hasTermsSection(beforeRevision, headRevision)) {
    candidates.push({
      label: labels.termsToAvoid,
      section: changedTerms(beforeRevision, headRevision, labels.termsToAvoid),
    })
  }

  const sections = candidates.flatMap((candidate) =>
    candidate.section ? [candidate.section] : [],
  )
  const unchangedLabels = candidates
    .filter((candidate) => !candidate.section)
    .map((candidate) => candidate.label)

  return {
    sections,
    unchangedLabels,
    additions: sections.reduce(
      (total, section) => total + section.additions,
      0,
    ),
    removals: sections.reduce(
      (total, section) => total + section.removals,
      0,
    ),
  }
}
