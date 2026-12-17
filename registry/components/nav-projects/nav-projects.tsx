import {
  NavDocuments,
  type NavDocumentsAction,
  type NavDocumentsItem,
} from "@/registry/components/nav-documents/nav-documents"

export type NavProject = NavDocumentsItem

export type NavProjectAction = NavDocumentsAction

export type NavProjectsProps = {
  label?: string
  items: NavProject[]
  actions?: NavProjectAction[]
  moreLabel?: string
  onMore?: () => void
}

export function NavProjects({
  label = "Projects",
  items,
  actions = [],
  moreLabel = "More",
  onMore,
}: NavProjectsProps) {
  return (
    <NavDocuments
      label={label}
      items={items}
      actions={actions}
      moreLabel={moreLabel}
      onMore={onMore}
    />
  )
}
