import { format } from "date-fns"

import type { CalendarDay } from "../calendar-grid"
import { CALENDAR_KIND_BLOCK } from "../calendar-kind"
import {
  allDayForDay,
  type DaySegment,
  timedSegmentsForDay,
} from "../calendar-layout"
import { timedBlockStyle } from "../calendar-week-layout"
import type { CalendarEntry, CalendarLabels } from "../schema"
import { EntryBar } from "./entry-bar"
import { EntryStripe } from "./entry-stripe"
import { WeekGrid } from "./week-grid"

const WEEKDAYS = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
] as const

interface WeekViewProps {
  days: CalendarDay[]
  entries: CalendarEntry[]
  todayKey: string
  labels: CalendarLabels
  onOpen: (entry: CalendarEntry) => void
}

export function WeekView({
  days,
  entries,
  todayKey,
  labels,
  onOpen,
}: WeekViewProps) {
  const timedBlock = (segment: DaySegment) => (
    <button
      key={`${segment.entry.id}-${segment.startMinute}`}
      type="button"
      onClick={() => onOpen(segment.entry)}
      style={timedBlockStyle(segment)}
      className={`absolute flex overflow-hidden rounded-md px-2 py-1 text-left text-xs ${CALENDAR_KIND_BLOCK[segment.entry.kind]}`}
    >
      <div className="my-auto flex min-w-0 flex-1 gap-2">
        <EntryStripe kind={segment.entry.kind} />
        <div className="min-w-0 flex-1">
          <span className="block truncate font-medium">
            {segment.entry.title}
          </span>
          <span className="block truncate text-foreground/80">
            {format(new Date(segment.entry.startsAt), "HH:mm")} –{" "}
            {format(new Date(segment.entry.endsAt), "HH:mm")}
          </span>
        </div>
      </div>
    </button>
  )

  return (
    <section
      aria-label={labels.weekView}
      data-testid="calendar-week"
      data-slot="calendar-week"
      className="h-full"
    >
      <WeekGrid
        days={days}
        todayKey={todayKey}
        weekdayLabels={WEEKDAYS.map((weekday) => labels.weekdays[weekday])}
        allDayLabel={labels.allDay}
        renderAllDay={(day) =>
          allDayForDay(entries, day.date).map((entry) => (
            <EntryBar key={entry.id} entry={entry} onOpen={onOpen} />
          ))
        }
        renderTimed={(day) =>
          timedSegmentsForDay(entries, day.date).map((segment) =>
            timedBlock(segment),
          )
        }
      />
    </section>
  )
}
