import {
  BellIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDotIcon,
  CircleHelpIcon,
  CirclePauseIcon,
  CirclePlusIcon,
  CircleUserRoundIcon,
  CircleXIcon,
  CommandIcon,
  CreditCardIcon,
  DatabaseIcon,
  FolderIcon,
  LayersIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  MailIcon,
  RocketIcon,
  SearchIcon,
  Settings2Icon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react"

export const icons = {
  bell: BellIcon,
  "circle-alert": CircleAlertIcon,
  "circle-check": CircleCheckIcon,
  "circle-dot": CircleDotIcon,
  "circle-help": CircleHelpIcon,
  "circle-pause": CirclePauseIcon,
  "circle-plus": CirclePlusIcon,
  "circle-user-round": CircleUserRoundIcon,
  "circle-x": CircleXIcon,
  command: CommandIcon,
  "credit-card": CreditCardIcon,
  database: DatabaseIcon,
  folder: FolderIcon,
  layers: LayersIcon,
  "layout-dashboard": LayoutDashboardIcon,
  list: ListIcon,
  "log-out": LogOutIcon,
  mail: MailIcon,
  rocket: RocketIcon,
  search: SearchIcon,
  "settings-2": Settings2Icon,
  "shield-check": ShieldCheckIcon,
  sparkles: SparklesIcon,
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
