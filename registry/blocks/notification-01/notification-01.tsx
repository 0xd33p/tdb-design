"use client"

import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "@/registry/components/workspace-layout/workspace-layout"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { NotificationListPage } from "./notification-list-page"
import {
  notification01DataSchema,
  type Notification01Data,
  type NotificationFilter,
  type NotificationItem,
} from "./schema"

const defaultData = notification01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Notification01Props = {
  data?: Notification01Data
  brandLogo?: ReactNode
  onNotificationsChange?: (notifications: NotificationItem[]) => void
  onNotificationOpen?: (notification: NotificationItem) => void
}

export function Notification01({
  data = defaultData,
  brandLogo,
  onNotificationsChange,
  onNotificationOpen,
}: Notification01Props) {
  const [items, setItems] = useState(data.notifications.items)
  const [syncedItems, setSyncedItems] = useState(data.notifications.items)
  if (syncedItems !== data.notifications.items) {
    setSyncedItems(data.notifications.items)
    setItems(data.notifications.items)
  }
  const [filter, setFilter] = useState<NotificationFilter>("all")
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [query, setQuery] = useState("")
  const [searchKey, setSearchKey] = useState(0)

  const { people, filters, groups, labels } = data.notifications
  const unreadCount = items.filter((item) => item.unread).length
  const normalizedQuery = query.trim().toLowerCase()
  const hasActiveFilters =
    filter !== "all" || unreadOnly || normalizedQuery.length > 0
  const filteredItems = items.filter((item) => {
    if (filter !== "all" && item.type !== filter) {
      return false
    }
    if (unreadOnly && !item.unread) {
      return false
    }
    if (!normalizedQuery) {
      return true
    }
    const actorName =
      people.find((person) => person.id === item.actor)?.name ?? ""
    const searchable = [
      actorName,
      item.issue.key,
      item.issue.title,
      item.type === "mention" || item.type === "comment" ? item.comment : "",
      item.type === "status" ? `${item.from} ${item.to}` : "",
    ]
      .join(" ")
      .toLowerCase()
    return searchable.includes(normalizedQuery)
  })
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      icon: resolveIcon(group.icon),
      notifications: filteredItems.filter(
        (item) => item.group === group.id,
      ),
    }))
    .filter((group) => group.notifications.length > 0)

  function updateItems(nextItems: NotificationItem[]) {
    setItems(nextItems)
    onNotificationsChange?.(nextItems)
  }

  function handleToggleRead(notificationId: string) {
    updateItems(
      items.map((item) =>
        item.id === notificationId
          ? { ...item, unread: !item.unread }
          : item,
      ),
    )
  }

  function handleMarkAllRead() {
    if (unreadCount === 0) {
      return
    }
    updateItems(
      items.map((item) => (item.unread ? { ...item, unread: false } : item)),
    )
  }

  function handleOpen(notification: NotificationItem) {
    if (notification.unread) {
      updateItems(
        items.map((item) =>
          item.id === notification.id ? { ...item, unread: false } : item,
        ),
      )
    }
    onNotificationOpen?.(notification)
  }

  function handleClearFilters() {
    setFilter("all")
    setUnreadOnly(false)
    setQuery("")
    setSearchKey((current) => current + 1)
  }

  const navMain = {
    items: data.navMain.items.map((item) => {
      const resolved = withIcon(item)
      if (item.url !== "#notification") {
        return resolved
      }
      return {
        ...resolved,
        badge: unreadCount > 0 ? unreadCount : undefined,
      }
    }),
  }
  const headerAction = data.header.action
    ? withIcon(data.header.action)
    : undefined
  const navWork = {
    ...data.navWork,
    items: data.navWork.items.map((item) => withIcon(item)),
  }
  const navSecondary = {
    items: data.navSecondary.items.map((item) => withIcon(item)),
  }
  const userMenu = data.userMenu.items.map((item) => withIcon(item))

  return (
    <WorkspaceLayout
      sidebar={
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
          user={data.user}
          userMenu={userMenu}
          rail
        />
      }
      header={
        <SiteHeader
          title={data.header.title}
          actions={
            headerAction ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={unreadCount === 0}
                onClick={handleMarkAllRead}
              >
                {headerAction.icon}
                {headerAction.label}
              </Button>
            ) : undefined
          }
        />
      }
    >
      <NotificationListPage
        people={people}
        filters={filters}
        labels={labels}
        groups={visibleGroups}
        currentUserName={data.user.name}
        filter={filter}
        unreadOnly={unreadOnly}
        unreadCount={unreadCount}
        hasActiveFilters={hasActiveFilters}
        searchKey={searchKey}
        onFilterChange={setFilter}
        onUnreadOnlyChange={setUnreadOnly}
        onQueryChange={setQuery}
        onClearFilters={handleClearFilters}
        onToggleRead={handleToggleRead}
        onOpen={handleOpen}
      />
    </WorkspaceLayout>
  )
}
