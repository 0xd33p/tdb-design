import { Badge } from "@/components/ui/badge"
import type {
  WikiPageType,
  WikiRevisionStatus,
  WikiScope,
  WikiSourceKind,
} from "./schema"
import { useWikiLabels } from "./wiki-labels"

export function WikiTypeBadge({ type }: { type: WikiPageType }) {
  const labels = useWikiLabels()
  return <Badge variant="secondary">{labels.common.pageType[type]}</Badge>
}

export function WikiScopeBadge({ scope }: { scope: WikiScope }) {
  const labels = useWikiLabels()
  return <Badge variant="outline">{labels.common.scope[scope]}</Badge>
}

export function WikiSourceKindBadge({ kind }: { kind: WikiSourceKind }) {
  const labels = useWikiLabels()
  return <Badge variant="outline">{labels.common.sourceKind[kind]}</Badge>
}

export function WikiRevisionStatusBadge({
  status,
}: {
  status: WikiRevisionStatus
}) {
  const labels = useWikiLabels()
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
      {labels.common.revisionStatus[status]}
    </Badge>
  )
}
