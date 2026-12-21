import type { WikiRevisionRecord } from "./schema"
import type { WikiLabels } from "./wiki-labels"

export function wikiRevisionLabel(
  revision: WikiRevisionRecord,
  labels: WikiLabels,
) {
  return revision.version
    ? `v${revision.version}`
    : labels.common.revisionStatus[revision.status]
}
