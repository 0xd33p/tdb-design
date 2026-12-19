import { format } from "date-fns"
import type { ReactNode } from "react"

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import type { CalendarDay } from "../calendar-grid"

const COLUMNS = "grid-cols-[4rem_repeat(7,minmax(0,1fr))]"
const HOURS = Array.from({ length: 24 }, (_, hour) => hour)
const HOUR_HEIGHT = 48
const DAY_HEIGHT = HOURS.length * HOUR_HEIGHT

const hourLabel = (hour: number) => `${String(hour).padStart(2, "0")}:00`

interface WeekGridProps {
  days: CalendarDay[]
  todayKey: string
  weekdayLabels: string[]
  allDayLabel: string
  renderAllDay: (day: CalendarDay) => ReactNode
  renderTimed: (day: CalendarDay) => ReactNode
}

export function WeekGrid({
  days,
  todayKey,
  weekdayLabels,
  allDayLabel,
  renderAllDay,
  renderTimed,
}: WeekGridProps) {
  return (
    <ScrollArea className="h-full">
      <div className="min-w-3xl">
        <div className="sticky top-0 z-10 bg-background">
          <div className={`grid ${COLUMNS} border-b bg-muted/40`}>
            <div />
            {days.map((day, index) => (
              <div
                key={day.key}
                data-testid="week-header-day"
                data-slot="week-header-day"
                className={`border-l px-2 py-2 text-center text-xs ${day.key === todayKey ? "font-medium text-primary" : "text-muted-foreground"}`}
              >
                <div>{weekdayLabels[index]}</div>
                <div>{format(day.date, "d/M")}</div>
              </div>
            ))}
          </div>
          <div className={`grid ${COLUMNS} border-b bg-background`}>
            <div className="px-1 py-1 text-right text-xs text-muted-foreground">
              {allDayLabel}
            </div>
            {days.map((day) => (
              <div
                key={day.key}
                className={`flex min-h-8 flex-col gap-0.5 border-l p-0.5 ${day.key === todayKey ? "bg-primary/5" : ""}`}
              >
                {renderAllDay(day)}
              </div>
            ))}
          </div>
        </div>
        <div className={`grid ${COLUMNS}`}>
          <div className="relative" style={{ height: DAY_HEIGHT }}>
            {HOURS.map((hour) => (
              <div
                key={hour}
                style={{ top: hour * HOUR_HEIGHT + 2 }}
                className="absolute inset-x-0 pr-1 text-right text-xs leading-none text-muted-foreground"
              >
                {hourLabel(hour)}
              </div>
            ))}
          </div>
          {days.map((day) => (
            <div
              key={day.key}
              data-testid="week-grid-day"
              data-slot="week-grid-day"
              className={`relative border-l ${day.key === todayKey ? "bg-primary/5" : ""}`}
              style={{ height: DAY_HEIGHT }}
            >
              {HOURS.map((hour) => (
                <div
                  key={hour}
                  style={{ top: hour * HOUR_HEIGHT }}
                  className="absolute inset-x-0 border-t"
                />
              ))}
              {renderTimed(day)}
            </div>
          ))}
        </div>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
