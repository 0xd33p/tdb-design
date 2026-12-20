"use client"

import type { ReactNode } from "react"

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
import { ChartAreaInteractive } from "@/registry/components/chart-area-interactive/chart-area-interactive"
import { PageHeader } from "@/registry/components/page-header/page-header"
import { SectionCards } from "@/registry/components/section-cards/section-cards"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "@/registry/components/workspace-layout/workspace-layout"
import { DataTable } from "../data-table/data-table"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { dashboardDataSchema, type DashboardData } from "./schema"

const defaultData = dashboardDataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Dashboard01Props = {
  data?: DashboardData
  brandLogo?: ReactNode
  sidebar?: ReactNode
  headerActions?: ReactNode
  renderPage?: (page: { header: ReactNode; content: ReactNode }) => ReactNode
}

export function Dashboard01({
  data = defaultData,
  brandLogo,
  sidebar,
  headerActions,
  renderPage,
}: Dashboard01Props) {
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
  const headerActionButton = headerAction ? (
    <Button type="button">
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
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <SectionCards items={data.cards} />
        <div className="px-4 lg:px-6">
          <ChartAreaInteractive {...data.chart} />
        </div>
        <DataTable data={data.table} />
      </div>
    </div>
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
    >
      {renderPage
        ? renderPage({ header: pageHeader, content: pageContent })
        : pageContent}
    </WorkspaceLayout>
  )
}
