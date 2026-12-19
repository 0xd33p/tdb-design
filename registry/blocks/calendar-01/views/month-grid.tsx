import { format } from "date-fns"
import { Fragment, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import type { CalendarDay } from "../calendar-grid"

const VISIBLE_PER_DAY = 3

interface MonthGridProps<T> {
  days: CalendarDay[]
  todayKey: string
  weekdayLabels: string[]
  itemsOfDay: (day: CalendarDay) => T[]
  getKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  moreLabel: (count: number) => string
  dayLabel: (day: CalendarDay) => string
  dayTitle: (day: CalendarDay) => string
}

export function MonthGrid<T>({
  days,
  todayKey,
  weekdayLabels,
  itemsOfDay,
  getKey,
  renderItem,
  moreLabel,
  dayLabel,
  dayTitle,
}: MonthGridProps<T>) {
  const renderAll = (items: T[]) =>
    items.map((item) => (
      <Fragment key={getKey(item)}>{renderItem(item)}</Fragment>
    ))

  return (
    <ScrollArea className="h-full [&>[data-slot=scroll-area-viewport]>div]:h-full">
      <div className="flex h-full min-h-152 min-w-[57.6rem] flex-col">
        <ul className="grid shrink-0 grid-cols-7 border-b bg-muted/40 text-xs text-muted-foreground">
          {weekdayLabels.map((label) => (
            <li
              key={label}
              className="border-l px-2 py-2 text-center first:border-l-0"
            >
              {label}
            </li>
          ))}
        </ul>
        <ol className="grid flex-1 grid-cols-7 auto-rows-[minmax(7rem,1fr)]">
          {days.map((day) => {
            const items = itemsOfDay(day)
            const shown = items.slice(0, VISIBLE_PER_DAY)
            const hidden = items.length - shown.length
            return (
              <li
                key={day.key}
                aria-label={day.key}
                className={`flex flex-col gap-1 border-b border-l p-1 first:border-l-0 [&:nth-child(7n+1)]:border-l-0 ${day.inMonth ? "" : "bg-muted/30 text-muted-foreground"}`}
              >
                <span
                  className={`self-end px-1 text-xs ${day.key === todayKey ? "rounded-full bg-primary font-medium text-primary-foreground" : ""}`}
                >
                  {format(day.date, "d")}
                </span>
                {renderAll(shown)}
                {hidden > 0 && (
                  <Popover>
                    <PopoverTrigger
                      render={<Button variant="ghost" size="sm" />}
                    >
                      {moreLabel(hidden)}
                    </PopoverTrigger>
                    <PopoverContent
                      className="flex flex-col gap-1"
                      aria-label={dayLabel(day)}
                    >
                      <span className="text-sm font-medium">
                        {dayTitle(day)}
                      </span>
                      {renderAll(items)}
                    </PopoverContent>
                  </Popover>
                )}
              </li>
            )
          })}
        </ol>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
