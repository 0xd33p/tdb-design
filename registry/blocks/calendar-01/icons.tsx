import {
  BellIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CircleDotIcon,
  CircleHelpIcon,
  CirclePlusIcon,
  CircleUserRoundIcon,
  CommandIcon,
  CreditCardIcon,
  DoorOpenIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  MapPinIcon,
  SearchIcon,
  Settings2Icon,
  TagIcon,
} from "lucide-react"

export const icons = {
  bell: BellIcon,
  "book-open": BookOpenIcon,
  "calendar-days": CalendarDaysIcon,
  "circle-dot": CircleDotIcon,
  "circle-help": CircleHelpIcon,
  "circle-plus": CirclePlusIcon,
  "circle-user-round": CircleUserRoundIcon,
  command: CommandIcon,
  "credit-card": CreditCardIcon,
  "door-open": DoorOpenIcon,
  folder: FolderIcon,
  "layout-dashboard": LayoutDashboardIcon,
  list: ListIcon,
  "log-out": LogOutIcon,
  "map-pin": MapPinIcon,
  search: SearchIcon,
  "settings-2": Settings2Icon,
  tag: TagIcon,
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
