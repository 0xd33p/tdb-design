import {
  BellIcon,
  CircleDotIcon,
  CircleHelpIcon,
  CirclePlusIcon,
  CircleUserRoundIcon,
  CommandIcon,
  CreditCardIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  MailIcon,
  SearchIcon,
  Settings2Icon,
} from "lucide-react"

export const icons = {
  bell: BellIcon,
  "circle-dot": CircleDotIcon,
  "circle-help": CircleHelpIcon,
  "circle-plus": CirclePlusIcon,
  "circle-user-round": CircleUserRoundIcon,
  command: CommandIcon,
  "credit-card": CreditCardIcon,
  folder: FolderIcon,
  "layout-dashboard": LayoutDashboardIcon,
  list: ListIcon,
  "log-out": LogOutIcon,
  mail: MailIcon,
  search: SearchIcon,
  "settings-2": Settings2Icon,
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
