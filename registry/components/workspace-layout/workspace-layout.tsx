"use client"

import type { CSSProperties, ReactNode } from "react"

import { ScrollArea } from "@/components/ui/scroll-area"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export type WorkspaceLayoutProps = {
  sidebar: ReactNode
  siteHeader: ReactNode
  header: ReactNode
  children: ReactNode
  dialogs?: ReactNode
  scroll?: boolean
}

export function WorkspaceLayout({
  sidebar,
  siteHeader,
  header,
  children,
  dialogs,
  scroll = true,
}: WorkspaceLayoutProps) {
  return (
    <SidebarProvider
      className="md:h-svh md:overflow-hidden"
      style={
        {
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      {sidebar}
      <div
        className={
          scroll
            ? "flex min-h-svh min-w-0 flex-1 flex-col gap-2 md:min-h-0 md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
            : "flex h-svh min-h-0 min-w-0 flex-1 flex-col gap-2 md:h-auto md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
        }
      >
        {siteHeader}
        <SidebarInset
          className={
            scroll
              ? "flex min-h-0 min-w-0 flex-1 flex-col border border-border md:overflow-hidden md:rounded-xl md:shadow-sm"
              : "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden border border-border md:rounded-xl md:shadow-sm"
          }
        >
          {header}
          {scroll ? (
            <ScrollArea className="min-w-0 [&>[data-slot=scroll-area-viewport]]:overflow-x-hidden! md:min-h-0 md:flex-1">
              {children}
            </ScrollArea>
          ) : (
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              {children}
            </div>
          )}
        </SidebarInset>
      </div>
      {dialogs}
    </SidebarProvider>
  )
}
