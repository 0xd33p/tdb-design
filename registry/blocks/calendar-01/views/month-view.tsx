import { format } from "date-fns"
import { enGB } from "date-fns/locale"

import { DATE_KEY, type CalendarDay } from "../calendar-grid"
import { CALENDAR_KIND_BAR } from "../calendar-kind"
import { entriesForDay } from "../calendar-layout"
import { formatLabel } from "../format-label"
import type { CalendarEntry, CalendarLabels } from "../schema"
import { EntryBar } from "./entry-bar"
import { EntryStripe } from "./entry-stripe"
import { MonthGrid } from "./month-grid"

const WEEKDAYS = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
] as const

interface MonthViewProps {
  days: CalendarDay[]
  entries: CalendarEntry[]
  todayKey: string
  labels: CalendarLabels
  onOpen: (entry: CalendarEntry) => void
}

export function MonthView({
  days,
  entries,
  todayKey,
  labels,
  onOpen,
}: MonthViewProps) {
  const chip = (entry: CalendarEntry) =>
    entry.allDay ? (
      <EntryBar key={entry.id} entry={entry} onOpen={onOpen} />
    ) : (
      <button
        key={entry.id}
        type="button"
        onClick={() => onOpen(entry)}
        className={`flex w-full items-center gap-2 truncate rounded-md px-2 py-0.5 text-left text-xs ${CALENDAR_KIND_BAR[entry.kind]}`}
      >
        <EntryStripe kind={entry.kind} />
        <span className="shrink-0 text-foreground/80">
          {format(new Date(entry.startsAt), "HH:mm")}
        </span>
        <span className="truncate font-medium">{entry.title}</span>
      </button>
    )

  return (
    <section
      aria-label={labels.monthView}
      data-testid="calendar-month"
      data-slot="calendar-month"
      className="h-full"
    >
      <MonthGrid
        days={days}
        todayKey={todayKey}
        weekdayLabels={WEEKDAYS.map((weekday) => labels.weekdays[weekday])}
        itemsOfDay={(day) => entriesForDay(entries, day.date)}
        getKey={(entry) => entry.id}
        renderItem={chip}
        moreLabel={(count) =>
          formatLabel(labels.more, { count })
        }
        dayLabel={(day) => formatLabel(labels.onDay, { date: day.key })}
        dayTitle={(day) =>
          format(day.date, DATE_KEY, { locale: enGB })
        }
      />
    </section>
  )
}
