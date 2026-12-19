"use client"

import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { SearchInput } from "@/registry/components/search-input/search-input"
import { NavDocuments, type NavDocumentsProps } from "@/registry/components/nav-documents/nav-documents"
import { NavFlat, type NavFlatProps } from "@/registry/components/nav-flat/nav-flat"
import { NavMain, type NavMainProps } from "@/registry/components/nav-main/nav-main"
import { NavProjects, type NavProjectsProps } from "@/registry/components/nav-projects/nav-projects"
import { NavSecondary, type NavSecondaryProps } from "@/registry/components/nav-secondary/nav-secondary"
import { NavUser, type NavUserMenuItem, type NavUserProfile } from "@/registry/components/nav-user/nav-user"

export type AppSidebarBrand = {
  name: string
  url: string
  icon?: React.ReactNode
  logo?: React.ReactNode
}

export type AppSidebarSearch = {
  label?: string
  placeholder?: string
  onValueChange?: (value: string) => void
}

export type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  brand?: AppSidebarBrand
  header?: React.ReactNode
  nav?: React.ReactNode
  footer?: React.ReactNode
  navMain?: NavMainProps
  navWork?: NavFlatProps
  navDocuments?: NavDocumentsProps
  navProjects?: NavProjectsProps
  navSecondary?: NavSecondaryProps
  user?: NavUserProfile
  userMenu?: NavUserMenuItem[]
  search?: AppSidebarSearch | false
  rail?: boolean
}

export function AppSidebar({
  brand,
  header,
  nav,
  footer,
  navMain,
  navWork,
  navDocuments,
  navProjects,
  navSecondary,
  user,
  userMenu = [],
  search,
  rail = false,
  ...props
}: AppSidebarProps) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader className="p-2 pt-0">
        {header ??
          (brand ? (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size="lg"
                  className="data-[slot=sidebar-menu-button]:p-1.5!"
                  render={<a href={brand.url} />}
                  aria-label={brand.logo ? brand.name : undefined}
                >
                  {brand.logo ?? (
                    <>
                      {brand.icon}
                      <span className="text-base font-semibold">
                        {brand.name}
                      </span>
                    </>
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          ) : null)}
        {search === false ? null : (
          <SearchInput
            aria-label={search?.label ?? "Search workspace"}
            placeholder={search?.placeholder ?? "Search..."}
            onValueChange={search?.onValueChange}
          />
        )}
      </SidebarHeader>
      <SidebarContent>
        {nav ?? (
          <>
            {navMain ? <NavMain {...navMain} /> : null}
            {navWork ? <NavFlat {...navWork} /> : null}
            {navDocuments ? <NavDocuments {...navDocuments} /> : null}
            {navProjects ? <NavProjects {...navProjects} /> : null}
            {navSecondary ? (
              <NavSecondary {...navSecondary} className="mt-auto" />
            ) : null}
          </>
        )}
      </SidebarContent>
      <SidebarFooter>
        {footer ?? (user ? <NavUser user={user} items={userMenu} /> : null)}
      </SidebarFooter>
      {rail ? <SidebarRail /> : null}
    </Sidebar>
  )
}
