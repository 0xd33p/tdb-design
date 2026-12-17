"use client"

import type { CSSProperties } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { TeamSwitcher } from "@/registry/components/team-switcher/team-switcher"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { sidebar07DataSchema, type Sidebar07Data } from "./schema"

const defaultData = sidebar07DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Sidebar07Props = {
  data?: Sidebar07Data
}

export function Sidebar07({ data = defaultData }: Sidebar07Props) {
  const teams = data.teams.map((team) => ({
    ...team,
    logo: resolveIcon(team.logo),
  }))
  const navMain = {
    ...data.navMain,
    items: data.navMain.items.map((item) => withIcon(item)),
  }
  const projects = {
    ...data.projects,
    actions: data.projects.actions.map((action) => withIcon(action)),
    items: data.projects.items.map((item) => withIcon(item)),
  }
  const userMenu = data.userMenu.items.map((item) => withIcon(item))

  return (
    <SidebarProvider
      style={
        {
          "--header-height": "calc(var(--spacing) * 16)",
        } as CSSProperties
      }
    >
      <AppSidebar
        collapsible="icon"
        header={<TeamSwitcher teams={teams} />}
        navMain={navMain}
        navDocuments={projects}
        user={data.user}
        userMenu={userMenu}
        search={false}
        rail
      />
      <SidebarInset>
        <SiteHeader
          breadcrumb={
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href={data.header.breadcrumb.parent.url}>
                    {data.header.breadcrumb.parent.label}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    {data.header.breadcrumb.current}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          }
        />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
