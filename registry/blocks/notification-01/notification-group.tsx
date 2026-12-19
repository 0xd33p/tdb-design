"use client"

import { useId, useState, type ReactNode } from "react"
import { ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NotificationRow } from "./notification-row"
import type {
  Notification01Data,
  NotificationItem,
  NotificationPerson,
} from "./schema"

export type NotificationGroupProps = {
  label: string
  icon?: ReactNode
  notifications: NotificationItem[]
  people: NotificationPerson[]
  currentUserName: string
  labels: Notification01Data["notifications"]["labels"]
  onToggleRead: (notificationId: string) => void
  onOpen: (notification: NotificationItem) => void
}

export function NotificationGroup({
  label,
  icon,
  notifications,
  people,
  currentUserName,
  labels,
  onToggleRead,
  onOpen,
}: NotificationGroupProps) {
  const headingId = useId()
  const listId = useId()
  const [collapsed, setCollapsed] = useState(false)
  const toggleLabel = (collapsed ? labels.expand : labels.collapse).replace(
    "{{label}}",
    label,
  )

  return (
    <section
      aria-labelledby={headingId}
      data-slot="notification-group"
      className="flex flex-col rounded-xl p-1"
    >
      <header className="flex h-9 items-center gap-1 rounded-lg bg-muted/60 px-1.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-expanded={!collapsed}
          aria-controls={listId}
          aria-label={toggleLabel}
          className="size-5 shrink-0 text-muted-foreground"
          onClick={() => setCollapsed((current) => !current)}
        >
          <ChevronRightIcon
            className={
              collapsed
                ? "size-4"
                : "size-4 rotate-90 transition-transform"
            }
          />
        </Button>
        {icon ? (
          <span className="flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3.5">
            {icon}
          </span>
        ) : null}
        <h2 id={headingId} className="text-[13px] font-semibold">
          {label}
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {notifications.length}
        </span>
      </header>
      {!collapsed ? (
        <ul id={listId} className="mt-1 flex flex-col">
          {notifications.map((notification) => (
            <NotificationRow
              key={notification.id}
              notification={notification}
              actor={people.find(
                (person) => person.id === notification.actor,
              )}
              currentUserName={currentUserName}
              labels={labels}
              onToggleRead={onToggleRead}
              onOpen={onOpen}
            />
          ))}
        </ul>
      ) : null}
    </section>
  )
}
