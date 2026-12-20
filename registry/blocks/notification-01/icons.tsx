import {
  CalendarDaysIcon,
  ArchiveIcon,
  BellIcon,
  BookOpenIcon,
  CheckCheckIcon,
  CircleDotIcon,
  CircleHelpIcon,
  CircleUserRoundIcon,
  CommandIcon,
  CreditCardIcon,
  FolderIcon,
  HistoryIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  SearchIcon,
  Settings2Icon,
  SunIcon,
} from "lucide-react"

export const icons = {
  archive: ArchiveIcon,
  bell: BellIcon,
  "book-open": BookOpenIcon,
  "calendar-days": CalendarDaysIcon,
  "check-check": CheckCheckIcon,
  "circle-dot": CircleDotIcon,
  "circle-help": CircleHelpIcon,
  "circle-user-round": CircleUserRoundIcon,
  command: CommandIcon,
  "credit-card": CreditCardIcon,
  folder: FolderIcon,
  history: HistoryIcon,
  "layout-dashboard": LayoutDashboardIcon,
  list: ListIcon,
  "log-out": LogOutIcon,
  search: SearchIcon,
  "settings-2": Settings2Icon,
  sun: SunIcon,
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
