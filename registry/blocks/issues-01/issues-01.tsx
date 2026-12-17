"use client"

import type { CSSProperties } from "react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import {
  IssueList,
  type IssueListItem,
} from "@/registry/components/issue-list/issue-list"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { issues01DataSchema, type Issues01Data } from "./schema"

const defaultData = issues01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Issues01Props = {
  data?: Issues01Data
  onIssuesChange?: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onAddIssue?: (status: string) => void
}

export function Issues01({
  data = defaultData,
  onIssuesChange,
  onStatusChange,
  onAddIssue,
}: Issues01Props) {
  const navMain = {
    createAction: data.navMain.createAction
      ? withIcon(data.navMain.createAction)
      : undefined,
    items: data.navMain.items.map((item) => withIcon(item)),
  }
  const navSecondary = {
    items: data.navSecondary.items.map((item) => withIcon(item)),
  }
  const userMenu = data.userMenu.items.map((item) => withIcon(item))
  const { issueList } = data

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      <AppSidebar
        variant="inset"
        brand={{
          ...data.brand,
          icon: resolveIcon(data.brand.icon, "size-5!"),
        }}
        navMain={navMain}
        navSecondary={navSecondary}
        user={data.user}
        userMenu={userMenu}
      />
      <SidebarInset>
        <SiteHeader title={data.header.title} />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-muted-foreground">
                {issueList.issues.length} issues
              </p>
              <p className="hidden text-xs text-muted-foreground md:block">
                Drag an issue to another status to update it.
              </p>
            </div>
            <IssueList
              issues={issueList.issues}
              statuses={issueList.statuses}
              priorities={issueList.priorities}
              labelOptions={issueList.labelOptions}
              people={issueList.people}
              onIssuesChange={onIssuesChange}
              onStatusChange={onStatusChange}
              onAddIssue={onAddIssue}
            />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
