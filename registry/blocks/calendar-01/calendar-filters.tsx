import { DoorOpenIcon, MapPinIcon, TagIcon } from "lucide-react"

import {
  type CalendarBranch,
  type CalendarKind,
  type CalendarLabels,
  type CalendarRoom,
} from "./schema"
import { CALENDAR_KINDS } from "./schema"
import { calendarKindLabel } from "./calendar-kind"
import { CalendarFilterMenu } from "./calendar-filter-menu"
import type { CalendarMode } from "./calendar-grid"

interface CalendarFiltersProps {
  mode: CalendarMode
  kind: CalendarKind | undefined
  branchId: string | undefined
  roomId: string | undefined
  branches: CalendarBranch[]
  rooms: CalendarRoom[]
  labels: CalendarLabels
  onKindChange: (kind: CalendarKind | undefined) => void
  onBranchChange: (branchId: string | undefined) => void
  onRoomChange: (roomId: string | undefined) => void
  onClearAll: () => void
}

export function CalendarFilters({
  mode,
  kind,
  branchId,
  roomId,
  branches,
  rooms,
  labels,
  onKindChange,
  onBranchChange,
  onRoomChange,
  onClearAll,
}: CalendarFiltersProps) {
  const visibleRooms = rooms.filter(
    (room) => !branchId || room.branchId === branchId,
  )
  const branchFilter = {
    id: "branch",
    label: labels.filters.branch,
    icon: <MapPinIcon />,
    allLabel: labels.filters.allBranches,
    options: branches.map((branch) => ({
      value: branch.id,
      label: branch.name,
    })),
    value: branchId,
    onChange: onBranchChange,
  }

  if (mode === "rooms") {
    return (
      <CalendarFilterMenu
        labels={labels}
        onClearAll={onClearAll}
        filters={[branchFilter]}
      />
    )
  }

  return (
    <CalendarFilterMenu
      labels={labels}
      onClearAll={onClearAll}
      filters={[
        {
          id: "kind",
          label: labels.filters.kind,
          icon: <TagIcon />,
          allLabel: labels.filters.allKinds,
          options: CALENDAR_KINDS.map((value) => ({
            value,
            label: calendarKindLabel(value, labels),
          })),
          value: kind,
          onChange: (value) => onKindChange(value as CalendarKind | undefined),
        },
        branchFilter,
        {
          id: "room",
          label: labels.filters.room,
          icon: <DoorOpenIcon />,
          allLabel: labels.filters.allRooms,
          options: visibleRooms.map((room) => ({
            value: room.id,
            label: room.name,
          })),
          value: roomId,
          onChange: onRoomChange,
        },
      ]}
    />
  )
}
