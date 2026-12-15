"use client"

import * as React from "react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { ChartAreaInteractive } from "@/registry/components/chart-area-interactive/chart-area-interactive"
import { DataTable } from "@/registry/components/data-table/data-table"
import { SectionCards } from "@/registry/components/section-cards/section-cards"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { dashboardDataSchema, type DashboardData } from "./schema"

const defaultData = dashboardDataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Dashboard01Props = {
  data?: DashboardData
}

export function Dashboard01({ data = defaultData }: Dashboard01Props) {
  const navMain = {
    createAction: data.navMain.createAction
      ? withIcon(data.navMain.createAction)
      : undefined,
    secondaryAction: data.navMain.secondaryAction
      ? withIcon(data.navMain.secondaryAction)
      : undefined,
    items: data.navMain.items.map((item) => withIcon(item)),
  }
  const navDocuments = {
    ...data.navDocuments,
    actions: data.navDocuments.actions.map((action) => withIcon(action)),
    items: data.navDocuments.items.map((item) => withIcon(item)),
  }
  const navSecondary = {
    items: data.navSecondary.items.map((item) => withIcon(item)),
  }
  const userMenu = data.userMenu.items.map((item) => withIcon(item))

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar
        variant="inset"
        brand={{
          ...data.brand,
          icon: resolveIcon(data.brand.icon, "size-5!"),
        }}
        navMain={navMain}
        navDocuments={navDocuments}
        navSecondary={navSecondary}
        user={data.user}
        userMenu={userMenu}
      />
      <SidebarInset>
        <SiteHeader title={data.header.title} />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards items={data.cards} />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive {...data.chart} />
              </div>
              <DataTable data={data.table} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
