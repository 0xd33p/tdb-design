import { format } from "date-fns"
import { Fragment } from "react"

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { calendarKindLabel, CALENDAR_KIND_BLOCK } from "../calendar-kind"
import { formatLabel } from "../format-label"
import {
  hourLabel,
  ROOM_BOARD_HOURS,
  type RoomSlot,
  roomAllDayEntry,
  roomBusyHours,
  roomTimedSegments,
} from "../room-board-utils"
import type { CalendarEntry, CalendarLabels, CalendarRoom } from "../schema"
import { EntryStripe } from "./entry-stripe"

interface RoomBoardProps {
  rooms: CalendarRoom[]
  entries: CalendarEntry[]
  day: Date
  dayKey: string
  showBranch: boolean
  canBook: boolean
  labels: CalendarLabels
  onOpen: (entry: CalendarEntry) => void
  onBook: (slot: RoomSlot) => void
}

export function RoomBoard({
  rooms,
  entries,
  day,
  dayKey,
  showBranch,
  canBook,
  labels,
  onOpen,
  onBook,
}: RoomBoardProps) {
  const slotForHour = (roomId: string, hour: number): RoomSlot => ({
    roomId,
    date: dayKey,
    startTime: hourLabel(hour),
    endTime: hourLabel(hour + 1),
  })

  return (
    <section
      aria-label={labels.roomView}
      data-testid="calendar-rooms"
      data-slot="calendar-rooms"
      className="h-full"
    >
      <ScrollArea className="h-full [&>[data-slot=scroll-area-viewport]>div]:h-full">
        <div className="grid h-full min-w-[56rem] grid-cols-[10rem_repeat(12,minmax(4rem,1fr))] grid-rows-[auto] auto-rows-[minmax(4rem,1fr)]">
          <div className="sticky left-0 z-20 border-b bg-muted/40 px-2 py-1 text-xs font-medium text-foreground/80">
            {labels.roomBoard.room}
          </div>
          {ROOM_BOARD_HOURS.map((hour) => (
            <div
              key={hour}
              className="border-b border-l bg-muted/40 px-1 py-1 text-center text-xs text-foreground/80"
            >
              {hourLabel(hour)}
            </div>
          ))}
          {rooms.map((room) => {
            const allDay = roomAllDayEntry(entries, room.id)
            const segments = roomTimedSegments(entries, room.id, day)
            const busyHours = roomBusyHours(segments)
            return (
              <Fragment key={room.id}>
                <div className="sticky left-0 z-10 flex h-full min-h-16 flex-col justify-center border-t bg-background px-2 py-1 text-xs">
                  <span className="truncate font-medium">{room.name}</span>
                  {showBranch && (
                    <span className="truncate text-foreground/80">
                      {room.branchName}
                    </span>
                  )}
                </div>
                {allDay ? (
                  <div
                    data-testid={`room-row-${room.id}`}
                    data-slot="room-row"
                    className="col-span-12 border-t"
                  >
                    <button
                      data-testid={`room-all-day-${room.id}`}
                      data-slot="room-all-day"
                      type="button"
                      onClick={() => onOpen(allDay)}
                      className={`flex h-full min-h-16 w-full items-center gap-2 px-2 py-1 text-left text-xs ${CALENDAR_KIND_BLOCK[allDay.kind]}`}
                    >
                      <EntryStripe kind={allDay.kind} />
                      <span className="truncate font-medium">
                        {allDay.title}
                      </span>
                      <span className="shrink-0 text-foreground/80">
                        {labels.allDay}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div
                    data-testid={`room-row-${room.id}`}
                    data-slot="room-row"
                    className="relative col-span-12 grid grid-cols-12 border-t"
                  >
                    {ROOM_BOARD_HOURS.map((hour) => {
                      const busy = busyHours.has(hour)
                      const className = `h-full min-h-16 border-l ${busy ? "" : "hover:bg-muted/50"}`
                      if (busy || !canBook) {
                        return <div key={hour} className={className} />
                      }
                      return (
                        <button
                          key={hour}
                          type="button"
                          aria-label={formatLabel(labels.roomBoard.book, {
                            room: room.name,
                            hour: hourLabel(hour),
                          })}
                          onClick={() => onBook(slotForHour(room.id, hour))}
                          className={className}
                        />
                      )
                    })}
                    {segments.map((segment) => (
                      <button
                        key={segment.entry.id}
                        type="button"
                        onClick={() => onOpen(segment.entry)}
                        style={{
                          left: `${segment.left}%`,
                          width: `calc(${segment.width}% - 2px)`,
                        }}
                        className={`absolute inset-y-1 flex overflow-hidden rounded-md px-2 py-1 text-left text-xs ${CALENDAR_KIND_BLOCK[segment.entry.kind]}`}
                      >
                        <div className="my-auto flex min-w-0 flex-1 gap-2">
                          <EntryStripe kind={segment.entry.kind} />
                          <div className="min-w-0 flex-1">
                            <span className="block truncate font-medium">
                              {segment.entry.title}
                            </span>
                            <span className="block truncate text-foreground/80">
                              {format(
                                new Date(segment.entry.startsAt),
                                "HH:mm",
                              )}{" "}
                              –{" "}
                              {format(
                                new Date(segment.entry.endsAt),
                                "HH:mm",
                              )}
                            </span>
                            <span className="block truncate text-foreground/80">
                              {calendarKindLabel(segment.entry.kind, labels)}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </Fragment>
            )
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  )
}
