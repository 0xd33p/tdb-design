"use client"

import type { ReactNode } from "react"
import { BellIcon, CircleDotIcon, SearchXIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchInput } from "@/registry/components/search-input/search-input"
import { NotificationGroup } from "./notification-group"
import type {
  Notification01Data,
  NotificationFilter,
  NotificationItem,
  NotificationPerson,
} from "./schema"

type NotificationGroupItem = Omit<
  Notification01Data["notifications"]["groups"][number],
  "icon"
> & {
  icon?: ReactNode
  notifications: NotificationItem[]
}

export type NotificationListPageProps = {
  people: NotificationPerson[]
  filters: Notification01Data["notifications"]["filters"]
  labels: Notification01Data["notifications"]["labels"]
  groups: NotificationGroupItem[]
  currentUserName: string
  filter: NotificationFilter
  unreadOnly: boolean
  unreadCount: number
  hasActiveFilters: boolean
  searchKey: number
  onFilterChange: (value: NotificationFilter) => void
  onUnreadOnlyChange: (value: boolean) => void
  onQueryChange: (value: string) => void
  onClearFilters: () => void
  onToggleRead: (notificationId: string) => void
  onOpen: (notification: NotificationItem) => void
}

export function NotificationListPage({
  people,
  filters,
  labels,
  groups,
  currentUserName,
  filter,
  unreadOnly,
  unreadCount,
  hasActiveFilters,
  searchKey,
  onFilterChange,
  onUnreadOnlyChange,
  onQueryChange,
  onClearFilters,
  onToggleRead,
  onOpen,
}: NotificationListPageProps) {
  return (
    <div
      data-slot="notification-list-page"
      className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Select
            value={filter}
            onValueChange={(value) => {
              if (value !== null) {
                onFilterChange(value as NotificationFilter)
              }
            }}
            items={filters}
          >
            <SelectTrigger
              aria-label="Filter notifications"
              className="min-w-36"
            >
              <SelectValue placeholder="All notifications" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {filters.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <SearchInput
            key={searchKey}
            aria-label="Search notifications"
            placeholder="Search notifications..."
            variant="inline"
            className="h-7 w-40 sm:w-56"
            onValueChange={onQueryChange}
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="default"
          aria-pressed={unreadOnly}
          data-active={unreadOnly}
          className="text-muted-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground"
          onClick={() => onUnreadOnlyChange(!unreadOnly)}
        >
          <CircleDotIcon />
          {labels.unreadOnly}
          <span className="ml-0.5 text-xs text-muted-foreground tabular-nums">
            {unreadCount}
          </span>
        </Button>
      </div>

      {groups.length === 0 ? (
        <Empty className="border border-dashed border-border bg-muted/20 py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              {hasActiveFilters ? <SearchXIcon /> : <BellIcon />}
            </EmptyMedia>
            <EmptyTitle>
              {hasActiveFilters ? labels.emptyFilterTitle : labels.emptyTitle}
            </EmptyTitle>
            <EmptyDescription>
              {hasActiveFilters
                ? labels.emptyFilterDescription
                : labels.emptyDescription}
            </EmptyDescription>
          </EmptyHeader>
          {hasActiveFilters ? (
            <EmptyContent>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClearFilters}
              >
                {labels.clearFilters}
              </Button>
            </EmptyContent>
          ) : null}
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          {groups.map((group) => (
            <NotificationGroup
              key={group.id}
              label={group.label}
              icon={group.icon}
              notifications={group.notifications}
              people={people}
              currentUserName={currentUserName}
              onToggleRead={onToggleRead}
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
    </div>
  )
}
