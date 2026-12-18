import type { SelectionBarLabels } from "@/registry/components/selection-bar/selection-bar"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { Project } from "./schema"

export type ProjectListLayout = "list" | "board" | "timeline"

export type ProjectListProps = {
  projects: Project[]
  statuses: IssueOption[]
  healthOptions: IssueOption[]
  labelOptions?: IssueOption[]
  people?: IssuePerson[]
  onProjectsChange?: (projects: Project[]) => void
  onStatusChange?: (project: Project, status: string) => void
  onProjectOpen?: (project: Project) => void
  onAddProject?: (status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteProjects?: (projects: Project[]) => void
  selectionLabels?: Partial<SelectionBarLabels>
}
