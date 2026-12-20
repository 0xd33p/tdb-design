"use client"

import { format } from "date-fns"
import { useState, type ReactNode } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { NavUser } from "@/registry/components/nav-user/nav-user"
import { PageHeader } from "@/registry/components/page-header/page-header"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "@/registry/components/workspace-layout/workspace-layout"
import {
  type CalendarMode,
  calendarRange,
  DATE_KEY,
  parseDay,
  shiftDate,
} from "./calendar-grid"
import { CalendarPage } from "./calendar-page"
import { CalendarSidebarCard } from "./calendar-sidebar-card"
import { EntryDetailDialog } from "./entry-detail-dialog"
import { EntryDialog } from "./entry-dialog"
import {
  type CalendarEntryDraft,
  draftTimes,
  type EntryConflict,
} from "./entry-draft"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import type { RoomSlot } from "./room-board-utils"
import {
  type CalendarEntry,
  calendar01DataSchema,
  type Calendar01Data,
  type CalendarKind,
} from "./schema"

const defaultData = calendar01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

function overlapsRange(entry: CalendarEntry, from: Date, to: Date) {
  return (
    new Date(entry.startsAt).getTime() < to.getTime() &&
    new Date(entry.endsAt).getTime() > from.getTime()
  )
}

function nextEntryId(entries: CalendarEntry[]) {
  let index = entries.length + 1
  while (entries.some((entry) => entry.id === `entry-${index}`)) {
    index += 1
  }
  return `entry-${index}`
}

export type Calendar01Props = {
  data?: Calendar01Data
  brandLogo?: ReactNode
  sidebar?: ReactNode
  headerActions?: ReactNode
  notice?: ReactNode
  renderPage?: (page: { header: ReactNode; content: ReactNode }) => ReactNode
  defaultMode?: CalendarMode
  defaultDate?: string
  defaultEntryId?: string
  canCreate?: boolean
  canUpdate?: boolean
  canDelete?: boolean
  onEntriesChange?: (entries: CalendarEntry[]) => void
  onEntryOpen?: (entry: CalendarEntry) => void
  onEntryClose?: () => void
}

export function Calendar01({
  data = defaultData,
  brandLogo,
  sidebar,
  headerActions,
  notice,
  renderPage,
  defaultMode,
  defaultDate,
  defaultEntryId,
  canCreate = true,
  canUpdate = true,
  canDelete = true,
  onEntriesChange,
  onEntryOpen,
  onEntryClose,
}: Calendar01Props) {
  const { calendar } = data
  const { labels } = calendar
  const [today] = useState(() => new Date())
  const referenceDate = defaultDate
    ? parseDay(defaultDate, today)
    : parseDay(undefined, today)
  const todayKey = format(referenceDate, DATE_KEY)
  const [entries, setEntries] = useState<CalendarEntry[]>(calendar.entries)
  const [sourceEntries, setSourceEntries] = useState(calendar.entries)
  if (sourceEntries !== calendar.entries) {
    setSourceEntries(calendar.entries)
    setEntries(calendar.entries)
  }
  const [mode, setMode] = useState<CalendarMode>(defaultMode ?? "week")
  const [anchorKey, setAnchorKey] = useState(defaultDate ?? todayKey)
  const [kind, setKind] = useState<CalendarKind | undefined>(undefined)
  const [branchId, setBranchId] = useState<string | undefined>(undefined)
  const [roomId, setRoomId] = useState<string | undefined>(undefined)
  const [detailId, setDetailId] = useState<string | null>(
    defaultEntryId ?? null,
  )
  const [createOpen, setCreateOpen] = useState(false)
  const [createSlot, setCreateSlot] = useState<RoomSlot | undefined>(undefined)

  const anchor = parseDay(anchorKey, referenceDate)
  const range = calendarRange(mode, anchor)
  const visibleEntries = entries.filter((entry) => {
    if (!overlapsRange(entry, range.from, range.to)) return false
    if (mode === "rooms") {
      return !branchId || entry.branchId === branchId
    }
    if (kind && entry.kind !== kind) return false
    if (branchId && entry.branchId !== branchId) return false
    if (roomId && entry.roomId !== roomId) return false
    return true
  })
  const visibleRooms = calendar.rooms.filter(
    (room) => !branchId || room.branchId === branchId,
  )
  const detailEntry = detailId
    ? (entries.find((entry) => entry.id === detailId) ?? null)
    : null

  function applyEntries(nextEntries: CalendarEntry[]) {
    setEntries(nextEntries)
    onEntriesChange?.(nextEntries)
  }

  function fieldsForDraft(draft: CalendarEntryDraft) {
    const times = draftTimes(draft)
    const room = calendar.rooms.find((item) => item.id === draft.roomId)
    const department = calendar.departments.find(
      (item) => item.id === draft.departmentId,
    )
    const project =
      draft.kind === "event"
        ? calendar.projects.find((item) => item.id === draft.projectId)
        : undefined
    const attendees = draft.attendeeIds
      .map((personId) =>
        calendar.people.find((person) => person.id === personId),
      )
      .filter((person) => person !== undefined)
      .map((person) => ({
        id: person.id,
        name: person.name,
        avatarUrl: person.avatarUrl,
      }))
    return {
      kind: draft.kind,
      title: draft.title.trim(),
      allDay: draft.allDay,
      startsAt: times.startsAt,
      endsAt: times.endsAt,
      roomId: room?.id ?? null,
      roomName: room?.name ?? null,
      branchId: room?.branchId ?? null,
      branchName: room?.branchName ?? null,
      location: draft.location.trim() || null,
      departmentId: department?.id ?? null,
      departmentName: department?.name ?? null,
      guestName:
        draft.kind === "visit" ? draft.guestName.trim() || null : null,
      guestOrg: draft.kind === "visit" ? draft.guestOrg.trim() || null : null,
      projectId: project?.id ?? null,
      projectKey: project?.key ?? null,
      projectName: project?.name ?? null,
      note: draft.note.trim() || null,
      attendees,
    }
  }

  function findConflict(
    draft: CalendarEntryDraft,
    editingId: string | null,
  ): EntryConflict | null {
    if (!draft.roomId) return null
    const times = draftTimes(draft)
    const start = new Date(times.startsAt).getTime()
    const end = new Date(times.endsAt).getTime()
    const overlap = entries.find((entry) => {
      if (entry.id === editingId || entry.roomId !== draft.roomId) return false
      return (
        new Date(entry.startsAt).getTime() < end &&
        new Date(entry.endsAt).getTime() > start
      )
    })
    return overlap
      ? {
          title: overlap.title,
          startsAt: overlap.startsAt,
          endsAt: overlap.endsAt,
          allDay: overlap.allDay,
        }
      : null
  }

  function submitDraft(
    draft: CalendarEntryDraft,
    editingId: string | null,
  ): EntryConflict | null {
    const conflict = findConflict(draft, editingId)
    if (conflict) return conflict
    const fields = fieldsForDraft(draft)
    if (editingId) {
      applyEntries(
        entries.map((entry) =>
          entry.id === editingId ? { ...entry, ...fields } : entry,
        ),
      )
      return null
    }
    applyEntries([
      ...entries,
      {
        id: nextEntryId(entries),
        ...fields,
        createdByName: data.user.name,
      },
    ])
    return null
  }

  function openEntry(entry: CalendarEntry) {
    setDetailId(entry.id)
    onEntryOpen?.(entry)
  }

  function closeDetail() {
    setDetailId(null)
    onEntryClose?.()
  }

  function deleteEntry(entryId: string) {
    applyEntries(entries.filter((entry) => entry.id !== entryId))
    if (detailId === entryId) {
      setDetailId(null)
      onEntryClose?.()
    }
  }

  function openCreate(slot?: RoomSlot) {
    setCreateSlot(slot)
    setCreateOpen(true)
  }

  function closeCreate() {
    setCreateOpen(false)
    setCreateSlot(undefined)
  }

  function handleModeChange(nextMode: CalendarMode) {
    setMode(nextMode)
    if (nextMode === "rooms") {
      setKind(undefined)
      setRoomId(undefined)
    }
  }

  function handleBranchChange(nextBranchId: string | undefined) {
    setBranchId(nextBranchId)
    setRoomId(undefined)
  }

  function handleClearFilters() {
    setKind(undefined)
    setBranchId(undefined)
    setRoomId(undefined)
  }

  const navMain = data.navMain
    ? { items: data.navMain.items.map((item) => withIcon(item)) }
    : undefined
  const headerAction = data.header.action
    ? withIcon(data.header.action)
    : undefined
  const navWork = data.navWork
    ? { ...data.navWork, items: data.navWork.items.map((item) => withIcon(item)) }
    : undefined
  const navSecondary = data.navSecondary
    ? { items: data.navSecondary.items.map((item) => withIcon(item)) }
    : undefined
  const userMenu = data.userMenu
    ? data.userMenu.items.map((item) => withIcon(item))
    : []
  const headerActionButton =
    headerAction && canCreate ? (
      <Button type="button" onClick={() => openCreate()}>
        {headerAction.icon}
        {headerAction.label}
      </Button>
    ) : undefined
  const pageHeader = (
    <PageHeader
      title={data.header.title}
      actions={
        headerActions || headerActionButton ? (
          <>
            {headerActions}
            {headerActionButton}
          </>
        ) : undefined
      }
    />
  )
  const pageContent = (
    <CalendarPage
      mode={mode}
      anchor={anchor}
      days={range.days}
      todayKey={todayKey}
      entries={visibleEntries}
      rooms={visibleRooms}
      branches={calendar.branches}
      labels={labels}
      kind={kind}
      branchId={branchId}
      roomId={roomId}
      canCreate={canCreate}
      notice={notice}
      onKindChange={setKind}
      onBranchChange={handleBranchChange}
      onRoomChange={setRoomId}
      onClearFilters={handleClearFilters}
      onModeChange={handleModeChange}
      onShift={(direction) =>
        setAnchorKey(shiftDate(anchor, mode, direction))
      }
      onToday={() => setAnchorKey(todayKey)}
      onOpenEntry={openEntry}
      onBookSlot={openCreate}
    />
  )

  return (
    <WorkspaceLayout
      scroll={false}
      sidebar={
        sidebar ?? (
          <AppSidebar
            variant="inset"
            brand={{
              ...data.brand,
              icon: resolveIcon(data.brand.icon, "size-5!"),
              logo: brandLogo,
            }}
            navMain={navMain}
            navWork={navWork}
            navSecondary={navSecondary}
            footer={
              <>
                <CalendarSidebarCard
                  entries={entries}
                  referenceDate={referenceDate}
                  labels={labels}
                  onOpen={openEntry}
                />
                <NavUser user={data.user} items={userMenu} />
              </>
            }
            rail
          />
        )
      }
      siteHeader={
        <SiteHeader
          breadcrumb={
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#workspace">Workspace</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{data.header.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          }
          user={data.user}
          userMenu={userMenu}
        />
      }
      header={renderPage ? undefined : pageHeader}
      dialogs={
        <>
          {detailEntry && (
            <EntryDetailDialog
              key={detailEntry.id}
              entry={detailEntry}
              referenceDate={referenceDate}
              calendar={calendar}
              labels={labels}
              canEdit={canUpdate && detailEntry.can?.update !== false}
              canDelete={canDelete && detailEntry.can?.delete !== false}
              onClose={closeDetail}
              onSave={submitDraft}
              onDelete={deleteEntry}
            />
          )}
          {createOpen && (
            <EntryDialog
              slot={createSlot}
              referenceDate={referenceDate}
              calendar={calendar}
              labels={labels}
              onClose={closeCreate}
              onSubmit={(draft) => submitDraft(draft, null)}
            />
          )}
        </>
      }
    >
      {renderPage
        ? renderPage({ header: pageHeader, content: pageContent })
        : pageContent}
    </WorkspaceLayout>
  )
}
