import { addDays, format } from "date-fns"
import { enGB } from "date-fns/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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

  return (
    <ScrollToolbar
      trailing={
        <div className="flex items-center gap-2">
          {filters}
          <Select
            value={mode}
            onValueChange={(value) => onModeChange(value as CalendarMode)}
            items={[
              { value: "week", label: labels.week },
              { value: "month", label: labels.month },
              { value: "rooms", label: labels.rooms },
            ]}
          >
            <SelectTrigger
              size="sm"
              aria-label={labels.viewMode}
              className="w-28 md:w-32"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">{labels.week}</SelectItem>
              <SelectItem value="month">{labels.month}</SelectItem>
              <SelectItem value="rooms">{labels.rooms}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      }
    >
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={labels.previous}
        onClick={() => onShift(-1)}
      >
        <ChevronLeft />
      </Button>
      <Button variant="outline" size="sm" onClick={onToday}>
        {labels.today}
      </Button>
      <Button
        variant="outline"
        size="icon-sm"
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
