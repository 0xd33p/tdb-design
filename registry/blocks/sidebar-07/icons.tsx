import {
  AudioWaveformIcon,
  BadgeCheckIcon,
  BellIcon,
  BookOpenIcon,
  BotIcon,
  CommandIcon,
  CreditCardIcon,
  FolderIcon,
  ForwardIcon,
  FrameIcon,
  GalleryVerticalEndIcon,
  LogOutIcon,
  MapIcon,
  PieChartIcon,
  Settings2Icon,
  SparklesIcon,
  SquareTerminalIcon,
  Trash2Icon,
} from "lucide-react"

export const icons = {
  "audio-waveform": AudioWaveformIcon,
  "badge-check": BadgeCheckIcon,
  bell: BellIcon,
  "book-open": BookOpenIcon,
  bot: BotIcon,
  command: CommandIcon,
  "credit-card": CreditCardIcon,
  folder: FolderIcon,
  forward: ForwardIcon,
  frame: FrameIcon,
  "gallery-vertical-end": GalleryVerticalEndIcon,
  "log-out": LogOutIcon,
  map: MapIcon,
  "pie-chart": PieChartIcon,
  "settings-2": Settings2Icon,
  sparkles: SparklesIcon,
  "square-terminal": SquareTerminalIcon,
  "trash-2": Trash2Icon,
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
