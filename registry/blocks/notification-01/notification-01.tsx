"use client"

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
import { PageHeader } from "@/registry/components/page-header/page-header"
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
  sidebar?: ReactNode
  headerActions?: ReactNode
  renderSiteHeader?: (breadcrumb: ReactNode) => ReactNode
  renderPage?: (page: { header: ReactNode; content: ReactNode }) => ReactNode
  homeLabel?: string
  homeHref?: string
  onNotificationsChange?: (notifications: NotificationItem[]) => void
  onNotificationOpen?: (notification: NotificationItem) => void
}

export function Notification01({
  data = defaultData,
  brandLogo,
  sidebar,
  headerActions,
  renderSiteHeader,
  renderPage,
  homeLabel,
  homeHref,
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
      "issue" in item ? (item.issue.key ?? "") : "",
      "issue" in item ? item.issue.title : item.title,
      item.type === "mention" || item.type === "comment" ? item.comment : "",
      item.type === "notice" ? (item.body ?? "") : "",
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

  const navMain = data.navMain
    ? {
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
  const headerActionButton = headerAction ? (
    <Button
      type="button"
      variant="outline"
      disabled={unreadCount === 0}
      onClick={handleMarkAllRead}
    >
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
  )
  const breadcrumb = (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href={homeHref ?? "#workspace"}>
            {homeLabel ?? "Workspace"}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{data.header.title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )

  return (
    <WorkspaceLayout
      scroll={!renderPage}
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
            user={data.user}
            userMenu={userMenu}
            rail
          />
        )
      }
      siteHeader={
        renderSiteHeader ? (
          renderSiteHeader(breadcrumb)
        ) : (
          <SiteHeader
            breadcrumb={breadcrumb}
            user={data.user}
            userMenu={userMenu}
          />
        )
      }
      header={renderPage ? undefined : pageHeader}
    >
      {renderPage
        ? renderPage({ header: pageHeader, content: pageContent })
        : pageContent}
    </WorkspaceLayout>
  )
}
