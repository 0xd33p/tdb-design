import type { WikiRevisionRecord } from "./schema"
import type { WikiLabels } from "./wiki-labels"

export function wikiRevisionLabel(
  revision: WikiRevisionRecord,
  labels: WikiLabels,
) {
  return revision.number
    ? `v${revision.number}`
    : labels.common.revisionStatus[revision.status]
}
