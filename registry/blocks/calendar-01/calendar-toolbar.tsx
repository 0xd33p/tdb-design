import { addDays, format } from "date-fns"
import { enGB } from "date-fns/locale"
import {
  CalendarDaysIcon,
  CalendarRangeIcon,
  ChevronLeft,
  ChevronRight,
  DoorOpenIcon,
} from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  type DisplayOption,
  DisplayOptionsMenu,
} from "@/registry/components/display-options-menu/display-options-menu"
import { type CalendarMode, calendarRange } from "./calendar-grid"
import type { CalendarLabels } from "./schema"
import { ScrollToolbar } from "./scroll-toolbar"

interface CalendarToolbarProps {
  mode: CalendarMode
  anchor: Date
  labels: CalendarLabels
  filters?: ReactNode
  onModeChange: (mode: CalendarMode) => void
  onShift: (direction: 1 | -1) => void
  onToday: () => void
}

export function CalendarToolbar({
  mode,
  anchor,
  labels,
  filters,
  onModeChange,
  onShift,
  onToday,
}: CalendarToolbarProps) {
  const range = calendarRange(mode, anchor)
  const last = addDays(range.to, -1)
  const period =
    mode === "week"
      ? `${format(range.from, "d MMM", { locale: enGB })} – ${format(last, "d MMM yyyy", { locale: enGB })}`
      : mode === "month"
        ? format(anchor, "MMMM yyyy", { locale: enGB })
        : format(anchor, "EEEE, d MMM yyyy", { locale: enGB })
  const modeOptions: readonly DisplayOption<CalendarMode>[] = [
    { value: "week", label: labels.week, icon: <CalendarRangeIcon /> },
    { value: "month", label: labels.month, icon: <CalendarDaysIcon /> },
    { value: "rooms", label: labels.rooms, icon: <DoorOpenIcon /> },
  ]

  return (
    <ScrollToolbar
      trailing={
        <div className="flex items-center gap-2">
          {filters}
          <DisplayOptionsMenu
            value={mode}
            onValueChange={onModeChange}
            options={modeOptions}
            triggerLabel={labels.viewMode}
          />
        </div>
      }
    >
      <Button
        variant="outline"
        aria-label={labels.previous}
        onClick={() => onShift(-1)}
      >
        <ChevronLeft />
      </Button>
      <Button variant="outline" onClick={onToday}>
        {labels.today}
      </Button>
      <Button
        variant="outline"
        aria-label={labels.next}
        onClick={() => onShift(1)}
      >
        <ChevronRight />
      </Button>
      <h2
        className="shrink-0 text-sm font-medium whitespace-nowrap"
        data-testid="calendar-period"
      >
        {period}
      </h2>
    </ScrollToolbar>
  )
}
