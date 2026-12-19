import { CALENDAR_KIND_BAR } from "../calendar-kind"
import type { CalendarEntry } from "../schema"
import { EntryStripe } from "./entry-stripe"

interface EntryBarProps {
  entry: CalendarEntry
  onOpen: (entry: CalendarEntry) => void
}

export const EntryBar = ({ entry, onOpen }: EntryBarProps) => (
  <button
    type="button"
    onClick={() => onOpen(entry)}
    className={`flex w-full items-center gap-2 rounded-md px-2 py-0.5 text-left text-xs ${CALENDAR_KIND_BAR[entry.kind]}`}
  >
    <EntryStripe kind={entry.kind} />
    <span className="truncate">{entry.title}</span>
  </button>
)
