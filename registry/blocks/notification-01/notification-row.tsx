import {
  ArrowRightIcon,
  AtSignIcon,
  CircleCheckIcon,
  CircleDotIcon,
  CircleIcon,
  MessageSquareIcon,
  UserPlusIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import type { NotificationItem, NotificationPerson } from "./schema"

const actionLabels: Record<NotificationItem["type"], string> = {
  mention: "mentioned you in",
  comment: "commented on",
  assigned: "assigned you to",
  status: "moved",
}

const typeIcons = {
  mention: AtSignIcon,
  comment: MessageSquareIcon,
  assigned: UserPlusIcon,
  status: CircleDotIcon,
} as const

const typeIconClassNames: Record<NotificationItem["type"], string> = {
  mention: "text-info",
  comment: "text-muted-foreground",
  assigned: "text-warning",
  status: "text-success",
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function MentionText({
  text,
  currentUserName,
}: {
  text: string
  currentUserName: string
}) {
  const mention = `@${currentUserName}`
  const parts = text.split(new RegExp(`(${escapeRegExp(mention)})`, "gi"))

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === mention.toLowerCase() ? (
          <span
            key={index}
            className="rounded-sm bg-info/10 px-0.5 font-medium text-foreground"
          >
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  )
}

export type NotificationRowProps = {
  notification: NotificationItem
  actor?: NotificationPerson
  currentUserName: string
  onToggleRead: (notificationId: string) => void
  onOpen: (notification: NotificationItem) => void
}

export function NotificationRow({
  notification,
  actor,
  currentUserName,
  onToggleRead,
  onOpen,
}: NotificationRowProps) {
  const unread = notification.unread === true
  const TypeIcon = typeIcons[notification.type]
  const comment =
    notification.type === "mention" || notification.type === "comment"
      ? notification.comment
      : null
  const transition =
    notification.type === "status"
      ? { from: notification.from, to: notification.to }
      : null

  return (
    <li data-slot="notification-row" data-unread={unread}>
      <div className="flex items-start gap-2.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/40">
        <span
          aria-hidden="true"
          className="mt-2 flex size-2 shrink-0 items-center justify-center"
        >
          {unread ? <span className="size-1.5 rounded-full bg-info" /> : null}
        </span>
        <span className="relative mt-0.5 shrink-0">
          {actor ? (
            <PersonAvatar person={actor} className="size-7" />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground"
            >
              ?
            </span>
          )}
          <span
            aria-hidden="true"
            className={cn(
              "absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full border border-border bg-background",
              typeIconClassNames[notification.type],
            )}
          >
            <TypeIcon className="size-2.5" />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <p className="min-w-0 flex-1 text-[13px] leading-5 text-muted-foreground">
              <span className="font-medium text-foreground">
                {actor?.name ?? "Someone"}
              </span>{" "}
              {actionLabels[notification.type]}{" "}
              <button
                type="button"
                className="rounded-sm text-left font-medium text-foreground underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/30"
                onClick={() => onOpen(notification)}
              >
                {notification.issue.key}
                <span className="font-normal text-muted-foreground">
                  {" "}
                  · {notification.issue.title}
                </span>
              </button>
              {transition ? (
                <>
                  {" from "}
                  <span className="font-medium text-foreground">
                    {transition.from}
                  </span>{" "}
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="inline size-3 align-[-1.5px]"
                  />{" "}
                  <span className="font-medium text-foreground">
                    {transition.to}
                  </span>
                </>
              ) : null}
            </p>
            <div className="flex shrink-0 items-center gap-0.5">
              <span className="hidden pt-0.5 text-xs text-muted-foreground tabular-nums md:block">
                {notification.createdAt}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Mark ${notification.issue.key} as ${unread ? "read" : "unread"}`}
                className="size-6 text-muted-foreground [&_svg]:size-3.5"
                onClick={() => onToggleRead(notification.id)}
              >
                {unread ? <CircleCheckIcon /> : <CircleIcon />}
              </Button>
            </div>
          </div>
          <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums md:hidden">
            {notification.createdAt}
          </span>
          {comment ? (
            <p className="mt-1.5 rounded-lg bg-muted/40 px-2.5 py-2 text-[13px] leading-5 text-muted-foreground">
              <MentionText
                text={comment}
                currentUserName={currentUserName}
              />
            </p>
          ) : null}
        </div>
      </div>
    </li>
  )
}
