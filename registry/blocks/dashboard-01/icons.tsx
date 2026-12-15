import {
  BellIcon,
  ChartBarIcon,
  CircleHelpIcon,
  CirclePlusIcon,
  CircleUserRoundIcon,
  CommandIcon,
  CreditCardIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  MailIcon,
  SearchIcon,
  Settings2Icon,
  ShareIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"

export const icons = {
  bell: BellIcon,
  "chart-bar": ChartBarIcon,
  "circle-help": CircleHelpIcon,
  "circle-plus": CirclePlusIcon,
  "circle-user-round": CircleUserRoundIcon,
  command: CommandIcon,
  "credit-card": CreditCardIcon,
  database: DatabaseIcon,
  file: FileIcon,
  "file-chart-column": FileChartColumnIcon,
  folder: FolderIcon,
  "layout-dashboard": LayoutDashboardIcon,
  list: ListIcon,
  "log-out": LogOutIcon,
  mail: MailIcon,
  search: SearchIcon,
  "settings-2": Settings2Icon,
  share: ShareIcon,
  trash: Trash2Icon,
  users: UsersIcon,
} as const

export type IconName = keyof typeof icons

export const iconNames = Object.keys(icons) as [IconName, ...IconName[]]

export function resolveIcon(name: IconName | undefined, className?: string) {
  if (!name) {
    return undefined
  }
  const Icon = icons[name]
  return <Icon className={className} />
}
