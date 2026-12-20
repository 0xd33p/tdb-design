import { Badge } from "@/components/ui/badge"
import type {
  WikiPageType,
  WikiRevisionStatus,
  WikiScope,
  WikiSourceKind,
} from "./schema"

const PAGE_TYPE_LABEL: Record<WikiPageType, string> = {
  entity: "Entity",
  concept: "Concept",
  source: "Source",
  analysis: "Analysis",
  glossary: "Glossary",
  guide: "Guide",
}

const SCOPE_LABEL: Record<WikiScope, string> = {
  company: "Company",
  department: "Department",
  project: "Project",
}

const SOURCE_KIND_LABEL: Record<WikiSourceKind, string> = {
  document: "Document",
  transcript: "Transcript",
  text: "Pasted text",
}

const REVISION_STATUS_LABEL: Record<WikiRevisionStatus, string> = {
  applied: "Applied",
  pending: "Waiting",
  rejected: "Rejected",
}

export function WikiTypeBadge({ type }: { type: WikiPageType }) {
  return <Badge variant="secondary">{PAGE_TYPE_LABEL[type]}</Badge>
}

export function WikiScopeBadge({ scope }: { scope: WikiScope }) {
  return <Badge variant="outline">{SCOPE_LABEL[scope]}</Badge>
}

export function WikiSourceKindBadge({ kind }: { kind: WikiSourceKind }) {
  return <Badge variant="outline">{SOURCE_KIND_LABEL[kind]}</Badge>
}

export function WikiRevisionStatusBadge({
  status,
}: {
  status: WikiRevisionStatus
}) {
  return (
    <Badge
      variant={
        status === "rejected"
          ? "destructive"
          : status === "pending"
            ? "outline"
            : "secondary"
      }
    >
      {REVISION_STATUS_LABEL[status]}
    </Badge>
  )
}
