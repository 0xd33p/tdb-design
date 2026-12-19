import { CALENDAR_KIND_STRIPE } from "../calendar-kind"
import type { CalendarKind } from "../schema"

export const EntryStripe = ({ kind }: { kind: CalendarKind }) => (
  <span
    aria-hidden="true"
    className={`min-h-4 w-1 shrink-0 self-stretch rounded-sm ${CALENDAR_KIND_STRIPE[kind]}`}
  />
)
