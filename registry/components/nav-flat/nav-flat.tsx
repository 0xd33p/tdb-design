import type { ReactNode } from "react"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export type NavFlatItem = {
  title: string
  url: string
  icon?: ReactNode
  isActive?: boolean
  badge?: number
}

export type NavFlatLinkProps = {
  item: NavFlatItem
}

export function NavFlatLink({ item }: NavFlatLinkProps) {
  const badge =
    item.badge !== undefined && item.badge > 0
      ? item.badge > 99
        ? "99+"
        : String(item.badge)
      : null

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={item.title}
        isActive={item.isActive}
        render={<a href={item.url} />}
        className={badge ? "pr-8" : undefined}
      >
        {item.icon}
        <span>{item.title}</span>
      </SidebarMenuButton>
      {badge ? (
        <SidebarMenuBadge className="right-1.5 h-[1.125rem] min-w-[1.125rem] rounded-full bg-primary px-1 text-[0.625rem] font-semibold text-primary-foreground peer-hover/menu-button:text-primary-foreground peer-data-active/menu-button:text-primary-foreground">
          {badge}
        </SidebarMenuBadge>
      ) : null}
    </SidebarMenuItem>
  )
}

export type NavFlatProps = {
  label?: string
  items: NavFlatItem[]
}

export function NavFlat({ label, items }: NavFlatProps) {
  return (
    <SidebarGroup>
      {label ? <SidebarGroupLabel>{label}</SidebarGroupLabel> : null}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <NavFlatLink key={item.title} item={item} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
