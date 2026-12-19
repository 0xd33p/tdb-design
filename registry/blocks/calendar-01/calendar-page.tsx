import type { ReactNode } from "react"

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import type { CalendarDay, CalendarMode } from "./calendar-grid"
import { CalendarFilters } from "./calendar-filters"
import { CalendarToolbar } from "./calendar-toolbar"
import type { RoomSlot } from "./room-board-utils"
import type {
  CalendarBranch,
  CalendarEntry,
  CalendarKind,
  CalendarLabels,
  CalendarRoom,
} from "./schema"
import { MonthView } from "./views/month-view"
import { RoomBoard } from "./views/room-board"
import { WeekView } from "./views/week-view"

interface CalendarPageProps {
  mode: CalendarMode
  anchor: Date
  days: CalendarDay[]
  todayKey: string
  entries: CalendarEntry[]
  rooms: CalendarRoom[]
  branches: CalendarBranch[]
  labels: CalendarLabels
  kind: CalendarKind | undefined
  branchId: string | undefined
  roomId: string | undefined
  canCreate: boolean
  notice?: ReactNode
  onKindChange: (kind: CalendarKind | undefined) => void
  onBranchChange: (branchId: string | undefined) => void
  onRoomChange: (roomId: string | undefined) => void
  onClearFilters: () => void
  onModeChange: (mode: CalendarMode) => void
  onShift: (direction: 1 | -1) => void
  onToday: () => void
  onOpenEntry: (entry: CalendarEntry) => void
  onBookSlot: (slot: RoomSlot) => void
}

export function CalendarPage({
  mode,
  anchor,
  days,
  todayKey,
  entries,
  rooms,
  branches,
  labels,
  kind,
  branchId,
  roomId,
  canCreate,
  notice,
  onKindChange,
  onBranchChange,
  onRoomChange,
  onClearFilters,
  onModeChange,
  onShift,
  onToday,
  onOpenEntry,
  onBookSlot,
}: CalendarPageProps) {
  const filters = (
    <CalendarFilters
      mode={mode}
      kind={kind}
      branchId={branchId}
      roomId={roomId}
      branches={branches}
      rooms={rooms}
      labels={labels}
      onKindChange={onKindChange}
      onBranchChange={onBranchChange}
      onRoomChange={onRoomChange}
      onClearAll={onClearFilters}
    />
  )

  return (
    <div className="@container/main flex min-h-0 flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <CalendarToolbar
        mode={mode}
        anchor={anchor}
        labels={labels}
        filters={filters}
        onModeChange={onModeChange}
        onShift={onShift}
        onToday={onToday}
      />
      {notice}
      {mode === "week" ? (
        <div className="min-h-0 flex-1">
          <WeekView
            days={days}
            entries={entries}
            todayKey={todayKey}
            labels={labels}
            onOpen={onOpenEntry}
          />
        </div>
      ) : mode === "month" ? (
        <div className="min-h-0 flex-1">
          <MonthView
            days={days}
            entries={entries}
            todayKey={todayKey}
            labels={labels}
            onOpen={onOpenEntry}
          />
        </div>
      ) : rooms.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>{labels.roomBoard.noRoomsTitle}</EmptyTitle>
            <EmptyDescription>
              {labels.roomBoard.noRoomsDescription}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="min-h-0 flex-1">
          <RoomBoard
            rooms={rooms}
            entries={entries}
            day={anchor}
            dayKey={days[0].key}
            showBranch={!branchId}
            canBook={canCreate}
            labels={labels}
            onOpen={onOpenEntry}
            onBook={onBookSlot}
          />
        </div>
      )}
    </div>
  )
}
