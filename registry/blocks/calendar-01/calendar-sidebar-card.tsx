import { format, isSameDay } from "date-fns"
import { CalendarDaysIcon } from "lucide-react"
import { useCallback, useState } from "react"

import { Card } from "@/components/ui/card"
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { useSidebar } from "@/components/ui/sidebar"
import { calendarKindLabel, CALENDAR_KIND_SOLID } from "./calendar-kind"
import type { CalendarEntry, CalendarLabels } from "./schema"
import { entryDayOffset, upcomingWindow } from "./upcoming"

const TITLE_KEYS = ["today", "tomorrow", "dayAfter"] as const

const entryTime = (entry: CalendarEntry, allDayLabel: string): string => {
  if (entry.allDay) return allDayLabel
  const startsAt = new Date(entry.startsAt)
  const endsAt = new Date(entry.endsAt)
  const pattern = isSameDay(startsAt, endsAt) ? "HH:mm" : "HH:mm d/M"
  return `${format(startsAt, pattern)} – ${format(endsAt, pattern)}`
}

interface CalendarSidebarCardProps {
  entries: CalendarEntry[]
  referenceDate: Date
  labels: CalendarLabels
  onOpen: (entry: CalendarEntry) => void
}

export function CalendarSidebarCard({
  entries,
  referenceDate,
  labels,
  onOpen,
}: CalendarSidebarCardProps) {
  const { isMobile, setOpenMobile } = useSidebar()
  const [activeSlide, setActiveSlide] = useState({ key: "", index: 0 })
  const range = upcomingWindow(referenceDate)
  const upcoming = entries
    .filter((entry) => {
      const startsAt = new Date(entry.startsAt)
      return startsAt >= range.from && startsAt < range.to
    })
    .sort((left, right) => left.startsAt.localeCompare(right.startsAt))
  const listKey = upcoming.map((entry) => entry.id).join(",")
  const onCarouselApi = useCallback(
    (api: CarouselApi) => {
      if (!api) return
      const sync = () =>
        setActiveSlide({ key: listKey, index: api.selectedScrollSnap() })
      sync()
      api.on("select", sync)
      api.on("reInit", sync)
    },
    [listKey],
  )

  if (upcoming.length === 0) return null

  const activeIndex =
    activeSlide.key === listKey ? activeSlide.index : 0
  const current = upcoming[Math.min(activeIndex, upcoming.length - 1)]
  const currentDayOffset = entryDayOffset(
    new Date(current.startsAt),
    referenceDate,
  )

  return (
    <Card
      data-testid="sidebar-calendar-card"
      data-slot="calendar-sidebar-card"
      className={`group-data-[collapsible=icon]:hidden gap-0 overflow-hidden border-transparent py-0 ${CALENDAR_KIND_SOLID[current.kind]}`}
    >
      <div className="flex items-center gap-2 border-b border-current/20 px-3 py-2">
        <CalendarDaysIcon className="size-3.5 shrink-0" />
        <h2 className="min-w-0 flex-1 truncate text-xs font-medium">
          {labels.sidebar.titles[TITLE_KEYS[currentDayOffset]]}
        </h2>
        <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-current/40 px-2 py-0.5 text-xs font-medium">
          {calendarKindLabel(current.kind, labels)}
        </span>
      </div>
      <Carousel
        key={listKey}
        aria-label={labels.sidebar.title}
        setApi={onCarouselApi}
        opts={{ align: "start", loop: false }}
      >
        <CarouselContent className="ml-0">
          {upcoming.map((entry) => {
            const place = [entry.roomName, entry.location]
              .filter(Boolean)
              .join(" · ")
            const time = entryTime(entry, labels.allDay)
            return (
              <CarouselItem key={entry.id} className="basis-full pl-0">
                <a
                  href={`#calendar-entry-${entry.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onOpen(entry)
                    if (isMobile) setOpenMobile(false)
                  }}
                  className="flex flex-col gap-1 px-3 py-3 outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <span className="truncate text-sm font-medium">
                    {entry.title}
                  </span>
                  <span className="truncate text-xs">
                    {place ? `${time} · ${place}` : time}
                  </span>
                </a>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </Card>
  )
}
