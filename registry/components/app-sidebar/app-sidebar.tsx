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
} from "@/components/ui/sidebar"
import { SearchInput } from "@/registry/components/search-input/search-input"
import { NavDocuments, type NavDocumentsProps } from "@/registry/components/nav-documents/nav-documents"
import { NavMain, type NavMainProps } from "@/registry/components/nav-main/nav-main"
import { NavSecondary, type NavSecondaryProps } from "@/registry/components/nav-secondary/nav-secondary"
import { NavUser, type NavUserMenuItem, type NavUserProfile } from "@/registry/components/nav-user/nav-user"

export type AppSidebarBrand = {
  name: string
  url: string
  icon?: React.ReactNode
}

export type AppSidebarSearch = {
  label?: string
  placeholder?: string
  onValueChange?: (value: string) => void
}

export type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  brand: AppSidebarBrand
  navMain: NavMainProps
  navDocuments: NavDocumentsProps
  navSecondary: NavSecondaryProps
  user: NavUserProfile
  userMenu: NavUserMenuItem[]
  search?: AppSidebarSearch | false
}

export function AppSidebar({
  brand,
  navMain,
  navDocuments,
  navSecondary,
  user,
  userMenu,
  search,
  ...props
}: AppSidebarProps) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href={brand.url} />}
            >
              {brand.icon}
              <span className="text-base font-semibold">{brand.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        {search === false ? null : (
          <SearchInput
            aria-label={search?.label ?? "Search workspace"}
            placeholder={search?.placeholder ?? "Search..."}
            onValueChange={search?.onValueChange}
          />
        )}
      </SidebarHeader>
      <SidebarContent>
        <NavMain {...navMain} />
        <NavDocuments {...navDocuments} />
        <NavSecondary {...navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} items={userMenu} />
      </SidebarFooter>
    </Sidebar>
  )
}
